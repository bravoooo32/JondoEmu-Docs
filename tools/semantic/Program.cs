using System.Collections.Concurrent;
using System.Diagnostics;
using System.Text.Json;

using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

using Microsoft.CodeAnalysis.Text;

if (args.Length != 3)
{
    Console.Error.WriteLine("Usage: SemanticIndex <repo> <output> <compiler-inputs.json>");
    return 2;
}
string root=Path.GetFullPath(args[0]), output=Path.GetFullPath(args[1]);
Directory.CreateDirectory(output);
string GetGit(string arguments)
{
    using var p = Process.Start(new ProcessStartInfo("git", arguments) { WorkingDirectory=root, RedirectStandardOutput=true, UseShellExecute=false })!;
    string result=p.StandardOutput.ReadToEnd(); p.WaitForExit(); if(p.ExitCode!=0) throw new Exception("git failed"); return result;
}
string sha=GetGit("rev-parse HEAD").Trim();
var tracked=GetGit("ls-files").Split('\n',StringSplitOptions.RemoveEmptyEntries).ToHashSet(StringComparer.Ordinal);
string Rel(string? full) => string.IsNullOrEmpty(full)?"":Path.GetRelativePath(root,Path.GetFullPath(full)).Replace('\\','/');
bool Tracked(string? full) => full!=null && tracked.Contains(Rel(full));
using var captured=JsonDocument.Parse(File.ReadAllText(args[2]));
var input=captured.RootElement;
if(input.GetProperty("commit").GetString()!=sha)throw new Exception("Commit mismatch");
string profile=input.GetProperty("profile").GetString()!;
var projects=input.GetProperty("projects").EnumerateArray().ToArray();
var assemblies=projects.Select(p=>p.GetProperty("assembly").GetString()).ToHashSet();
var failed=new List<object>();
foreach(var x in input.GetProperty("failed").EnumerateArray())failed.Add(x);
var wsErrors=new List<string>();
string jsonPath(string n)=>Path.Combine(output,n+".jsonl");
using var edges=new StreamWriter(jsonPath("edges"));
using var declarations=new StreamWriter(jsonPath("bound-symbols"));
using var unresolved=new StreamWriter(jsonPath("unresolved-calls"));
using var diagnostics=new StreamWriter(jsonPath("diagnostics"));
void Write(StreamWriter w, object x) => w.WriteLine(JsonSerializer.Serialize(x));
var projectReports=new List<object>();
var edgeCounts=new Dictionary<string,long>();
long AddCount(Dictionary<string,long> d,string key) { d.TryGetValue(key,out var v);return d[key]=v+1; }
string DocId(ISymbol s) => s.GetDocumentationCommentId()??s.ToDisplayString(SymbolDisplayFormat.FullyQualifiedFormat);
ISymbol Canon(ISymbol s)
{
    if(s is IMethodSymbol m && m.ReducedFrom !=null) return m.ReducedFrom.OriginalDefinition;
    return s.OriginalDefinition;
}
bool Usable(ISymbol? s) => s!=null && s.Kind is (SymbolKind.Method or SymbolKind.NamedType or SymbolKind.Field or SymbolKind.Property or SymbolKind.Event)
    && s is not ITypeSymbol {TypeKind:TypeKind.Error} && s.ContainingType?.TypeKind!=TypeKind.Error;
object? Anchor(ISymbol s)
{
    foreach(var loc in s.Locations)
        if(loc.IsInSource&&Tracked(loc.SourceTree?.FilePath)){
            var line=loc.GetLineSpan().StartLinePosition;
            return new {path=Rel(loc.SourceTree?.FilePath),line=line.Line+1,col=line.Character+1};
        }
    return null;
}
var targetCache=new Dictionary<ISymbol,(string id,string display,string name,string? assembly,object? anchor)>(SymbolEqualityComparer.Default);
(string id,string display,string name,string? assembly,object? anchor) Describe(ISymbol s)
{
    s=Canon(s);
    if(targetCache.TryGetValue(s,out var t)) return t;
    t=(DocId(s),s.ToDisplayString(SymbolDisplayFormat.CSharpErrorMessageFormat),s.Name,s.ContainingAssembly?.Name,Anchor(s));
    targetCache[s]=t; return t;
}
string Usage(SyntaxNode n,ISymbol symbol)
{
    if(symbol is INamedTypeSymbol) return "type";
    if(symbol is IMethodSymbol) return "method-reference";
    SyntaxNode expr=n;
    if(n.Parent is MemberAccessExpressionSyntax a&&a.Name==n) expr=a;
    if(n.Parent is MemberBindingExpressionSyntax b&&b.Name==n) expr=b;
    if(expr.Parent is AssignmentExpressionSyntax ass&&ass.Left==expr)
        return ass.IsKind(SyntaxKind.SimpleAssignmentExpression)?"write":"read-write";
    if(expr.Parent is PrefixUnaryExpressionSyntax pre&&(pre.IsKind(SyntaxKind.PreIncrementExpression)||pre.IsKind(SyntaxKind.PreDecrementExpression)))return "read-write";
    if(expr.Parent is PostfixUnaryExpressionSyntax post&&(post.IsKind(SyntaxKind.PostIncrementExpression)||post.IsKind(SyntaxKind.PostDecrementExpression)))return "read-write";
    if(expr.Parent is ArgumentSyntax arg&&(arg.RefKindKeyword.IsKind(SyntaxKind.RefKeyword)||arg.RefKindKeyword.IsKind(SyntaxKind.OutKeyword)))return "by-ref";
    return "reference";
}
bool InvocationName(SimpleNameSyntax n)
{
    SyntaxNode expr=n;
    if(n.Parent is MemberAccessExpressionSyntax a&&a.Name==n)expr=a;
    if(n.Parent is MemberBindingExpressionSyntax b&&b.Name==n)expr=b;
    return expr.Parent is InvocationExpressionSyntax inv&&inv.Expression==expr;
}
ISymbol? Declaration(SemanticModel model,SyntaxNode n) => n switch {
    BaseTypeDeclarationSyntax or DelegateDeclarationSyntax or BaseMethodDeclarationSyntax or BasePropertyDeclarationSyntax or EnumMemberDeclarationSyntax or LocalFunctionStatementSyntax or AccessorDeclarationSyntax => model.GetDeclaredSymbol(n),
    VariableDeclaratorSyntax v when v.Parent?.Parent is FieldDeclarationSyntax or EventFieldDeclarationSyntax => model.GetDeclaredSymbol(n),
    _ => null
};
var ordered=new List<JsonElement>();
var byPath=projects.ToDictionary(p=>p.GetProperty("project").GetString()!);
var seen=new HashSet<string>();
void Visit(JsonElement pr) {
 string key=pr.GetProperty("project").GetString()!; if(!seen.Add(key))return;
 if(pr.TryGetProperty("sourceProjects",out var deps))foreach(var v in deps.EnumerateArray())if(byPath.TryGetValue(v.GetString()!,out var dep))Visit(dep);
 ordered.Add(pr);
}
foreach(var pr in projects)Visit(pr);
var compilations=new Dictionary<string,CSharpCompilation>();
foreach(var project in ordered)
{
    string projectKey=project.GetProperty("project").GetString()!,assembly=project.GetProperty("assembly").GetString()!;
    Console.WriteLine("Analyze "+projectKey+" ...");
    long resolvedCalls=0, files=0, bound=0, unbound=0, internalEdges=0,metadataEdges=0,externalEdges=0, declCount=0, errors=0,warnings=0;
    var ext=new Dictionary<string,long>();
    var filesWithErrors=new HashSet<string>();
    string baseDir=Path.GetDirectoryName(Path.Combine(root,projectKey))!;
    var raw=project.GetProperty("args").EnumerateArray().Select(x=>x.GetString()!).ToArray();
    var parsed=CSharpCommandLineParser.Default.Parse(raw,baseDir,sdkDirectory:null);
    var trees=new List<SyntaxTree>();
    foreach(var f in parsed.SourceFiles){
        string path=Path.GetFullPath(f.Path,baseDir);
        if(File.Exists(path))trees.Add(CSharpSyntaxTree.ParseText(SourceText.From(File.ReadAllText(path)),parsed.ParseOptions,path));
        else wsErrors.Add(projectKey+": compiler source absent: "+Rel(path));
    }
    var refs=new List<MetadataReference>();
    foreach(var r in parsed.MetadataReferences){
        string path=Path.GetFullPath(r.Reference,baseDir);
        if(File.Exists(path)){try {refs.Add(MetadataReference.CreateFromFile(path,r.Properties));} catch(Exception e){wsErrors.Add(projectKey+": "+e.Message);}}
        else wsErrors.Add(projectKey+": compiler reference absent: "+Path.GetFileName(path));
    }
    if(project.TryGetProperty("sourceProjects",out var depPaths))foreach(var d in depPaths.EnumerateArray()){
        string dp=d.GetString()!;
        if(!byPath.TryGetValue(dp,out var dep))continue;
        string depAsm=dep.GetProperty("assembly").GetString()!;
        string dpDir=Path.GetDirectoryName(Path.Combine(root,dp))!;
        // Use existing build reference assemblies where available, otherwise a source compilation reference.
        string? found=Directory.Exists(Path.Combine(dpDir,"obj","Debug"))?Directory.EnumerateFiles(Path.Combine(dpDir,"obj","Debug"),depAsm+".dll",SearchOption.AllDirectories).FirstOrDefault(f=>Path.GetFileName(Path.GetDirectoryName(f))=="ref"):null;
        if(found!=null){
            try{refs.Add(MetadataReference.CreateFromFile(found));}catch(Exception e){wsErrors.Add(projectKey+": "+e.Message);}
        }else if(compilations.TryGetValue(dp,out var dc))refs.Add(dc.ToMetadataReference());
        else wsErrors.Add(projectKey+": project reference unavailable "+dp);
    }
    if(project.TryGetProperty("implicitUsings",out var implicitUsings)&&implicitUsings.GetString()=="enable"&&!trees.Any(t=>t.FilePath.EndsWith(".GlobalUsings.g.cs"))){
        trees.Add(CSharpSyntaxTree.ParseText("global using System; global using System.Collections.Generic; global using System.IO; global using System.Linq; global using System.Net.Http; global using System.Threading; global using System.Threading.Tasks;",parsed.ParseOptions,Path.Combine(baseDir,"obj","DocumentationGlobalUsings.g.cs")));
    }
    var compilation=CSharpCompilation.Create(assembly,trees,refs,parsed.CompilationOptions);
    compilations[projectKey]=compilation;
    // Diagnostics are for this design-time compilation, not a build/test result.
    foreach(var d in compilation.GetDiagnostics().Where(d=>d.Severity is DiagnosticSeverity.Error or DiagnosticSeverity.Warning)){
        bool error=d.Severity==DiagnosticSeverity.Error;
        if(error)errors++;else warnings++;
        var loc=d.Location;
        if(error&&loc.IsInSource&&Tracked(loc.SourceTree?.FilePath))filesWithErrors.Add(Rel(loc.SourceTree?.FilePath));
        if(error||warnings<=100)Write(diagnostics,new{project=projectKey,severity=d.Severity.ToString(),code=d.Id,message=d.GetMessage(),path=loc.IsInSource?Rel(loc.SourceTree?.FilePath):null,line=loc.IsInSource?loc.GetLineSpan().StartLinePosition.Line+1:0});
    }
    foreach(var tree in compilation.SyntaxTrees)
    {
        if(!Tracked(tree.FilePath))continue;
        files++;
        string file=Rel(tree.FilePath);
        var model=compilation.GetSemanticModel(tree);
        var syntax=tree.GetRoot();
        void Emit(SyntaxNode node,ISymbol s,string role,ISymbol? caller=null)
        {
            if(!Usable(s))return; bound++;
            var t=Describe(s);
            var position=node.GetLocation().GetLineSpan().StartLinePosition;
            caller??=model.GetEnclosingSymbol(node.SpanStart);
            string? from=caller==null?null:DocId(Canon(caller));
            var sourceAnchor=caller==null?null:Anchor(Canon(caller));
            // An assembly-only target is not a verified source edge. It is still counted, not invented.
            if(t.anchor==null && !assemblies.Contains(t.assembly)){externalEdges++;AddCount(ext,t.assembly??"(unknown)");return;}
            if(t.anchor==null)metadataEdges++;else internalEdges++;
            AddCount(edgeCounts,role);
            Write(edges,new{project=projectKey,path=file,line=position.Line+1,col=position.Character+1,role,from,fromAnchor=sourceAnchor,target=t.id,targetName=t.name,targetDisplay=t.display,targetAssembly=t.assembly,targetAnchor=t.anchor,binding=t.anchor!=null?"source":"assembly"});
        }
        foreach(var n in syntax.DescendantNodes())
        {
            var declared=Declaration(model,n);
            if(declared!=null && Usable(declared)){
                var ds=Describe(declared);
                var pos=n.GetLocation().GetLineSpan().StartLinePosition;
                var end=n.GetLocation().GetLineSpan().EndLinePosition;
                var anchor=Anchor(declared);
                declCount++;
                Write(declarations,new{project=projectKey,path=file,line=pos.Line+1,end=end.Line+1,symbol=ds.id,name=ds.name,display=ds.display,kind=declared.Kind.ToString(),anchor});
                // Actual Roslyn relationships. Interfaces are direct declared interfaces only, not inferred implementations.
                if(declared is INamedTypeSymbol type){
                    if(type.BaseType!=null && type.BaseType.SpecialType!=SpecialType.System_Object)Emit(n,type.BaseType,"base-type",declared);
                    foreach(var i in type.Interfaces)Emit(n,i,"interface",declared);
                }
                if(declared is IMethodSymbol method){
                    if(method.OverriddenMethod!=null)Emit(n,method.OverriddenMethod,"override",declared);
                    foreach(var i in method.ExplicitInterfaceImplementations)Emit(n,i,"implements",declared);
                }
                if(declared is IPropertySymbol prop){
                    if(prop.OverriddenProperty!=null)Emit(n,prop.OverriddenProperty,"override",declared);
                    foreach(var i in prop.ExplicitInterfaceImplementations)Emit(n,i,"implements",declared);
                }
            }
            if(n is InvocationExpressionSyntax or ObjectCreationExpressionSyntax or ImplicitObjectCreationExpressionSyntax or ConstructorInitializerSyntax){
                var info=model.GetSymbolInfo(n);
                if(Usable(info.Symbol)){resolvedCalls++;Emit(n,info.Symbol!,n is InvocationExpressionSyntax?"call":"construct");}
                else{
                    unbound++;
                    var pos=n.GetLocation().GetLineSpan().StartLinePosition;
                    string expr=n is InvocationExpressionSyntax inv?inv.Expression.ToString():n.ToString();
                    Write(unresolved,new{project=projectKey,path=file,line=pos.Line+1,col=pos.Character+1,expression=expr.Length>250?expr[..250]:expr,reason=info.CandidateReason.ToString(),candidates=info.CandidateSymbols.Take(8).Select(x=>x.ToDisplayString(SymbolDisplayFormat.CSharpErrorMessageFormat))});
                }
            }else if(n is SimpleNameSyntax name&&!InvocationName(name)){
                // Filter namespace, local and parameter references via Usable().
                var info=model.GetSymbolInfo(n);
                if(Usable(info.Symbol))Emit(n,info.Symbol!,Usage(n,info.Symbol!));
            }
        }
        if(files%100==0)Console.WriteLine($"  {files} files, {internalEdges} source edges");
    }
    projectReports.Add(new {project=projectKey,assembly,files,declarations=declCount,boundOccurrences=bound,sourceEdges=internalEdges,assemblyEdges=metadataEdges,nonSourceOccurrences=externalEdges,resolvedCalls,unresolvedCalls=unbound,callResolutionRate=(resolvedCalls+unbound)==0?(double?)null:(double)resolvedCalls/(resolvedCalls+unbound),diagnosticErrors=errors,diagnosticWarnings=warnings,filesWithErrors=filesWithErrors.Order(),topNonSourceAssemblies=ext.OrderByDescending(x=>x.Value).Take(20)});
    Console.WriteLine($"DONE {projectKey}: {files} files; {internalEdges} source edges; {errors} errors; {unbound} unresolved calls");
    targetCache.Clear();
    edges.Flush(); declarations.Flush(); diagnostics.Flush(); unresolved.Flush();
    File.WriteAllText(Path.Combine(output,"semantic-manifest.json"),JsonSerializer.Serialize(new{sha,profile,method="Roslyn reconstructed compilation from read-only MSBuild evaluated compile items and project.assets.json compile references, SDK reference pack, existing generated sources. Same project source anchors; cross-project assembly targets joined by documentation ID. No build targets, source generators, analyzers or runtime dispatch. Diagnostics indicate limitations.",roslyn=typeof(Compilation).Assembly.GetName().Version?.ToString(),projects=projectReports,failed,workspaceDiagnostics=wsErrors,edgeCounts},new JsonSerializerOptions{WriteIndented=true}));
    // project compilations are shared across references; allow collection of semantic model caches.
    GC.Collect();
}
return 0;
