#!/usr/bin/env python3
"""Read one V214 topic, exact method or SQL-candidate record (stdlib only).
Examples:
 python tools/impact-v214.py RoomRoster
 python tools/impact-v214.py --id 59824 --limit 8
 python tools/impact-v214.py --topic dungeon-archmonster
 python tools/impact-v214.py --table CharacterItems
 python tools/impact-v214.py RoomRoster --base https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/
"""
import argparse,json,hashlib,urllib.request,pathlib
def bucket(s):
 h=2166136261
 for b in s.lower().encode('utf-8'):h=((h^b)*16777619)&0xffffffff
 return f'{h&255:02x}'
def main():
 p=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter)
 q=p.add_mutually_exclusive_group(required=True);q.add_argument('method',nargs='?');q.add_argument('--id',type=int);q.add_argument('--topic');q.add_argument('--table')
 p.add_argument('--base',default=str(pathlib.Path(__file__).resolve().parents[1]/'public/docs/ai/impact'));p.add_argument('--limit',type=int,default=10)
 a=p.parse_args()
 if not 1<=a.limit<=100:p.error('limit 1..100')
 def load(path):
  if a.base.startswith(('http://','https://')):
   with urllib.request.urlopen(a.base.rstrip('/')+'/'+path,timeout=30) as r:return json.load(r)
  return json.loads((pathlib.Path(a.base)/path).read_text(encoding='utf-8'))
 if a.topic:
  m=load('manifest.json');matches=[x for x in m['topics'] if x['id']==a.topic]
  if not matches:p.error('unknown topic')
  result=load(matches[0]['record'])
 elif a.table:
  k=a.table.strip().lower();idx=load('sql-index.json')
  if k not in idx:p.error('no SQL literal candidate with this exact name')
  result=load('sql/'+idx[k][0]+'.json');result['total']=len(result['occurrences']);result['occurrences']=result['occurrences'][:a.limit];result['warning']='Lexical SQL occurrences only; not a runtime access or schema guarantee.'
 else:
  if a.method:
   name=a.method.strip().lower();hits=load('names/'+bucket(name)+'.json').get(name,[])
   if len(hits)!=1:
    print(json.dumps({'query':name,'total':len(hits),'matches':hits[:a.limit],'instruction':'Choose exact project/overload using --id. No heuristic overload selection.'},ensure_ascii=False));return
   i=hits[0][0]
  else:i=a.id
  if i<0:p.error('id must be nonnegative')
  try:result=load(f'methods/{i//64:04d}.json')[str(i)]
  except (FileNotFoundError,KeyError,urllib.error.HTTPError):p.error('unknown method id for this commit')
  for key in ['incoming','outgoing','sqlCandidates','jsonCandidates']:
   result[key+'Total']=len(result[key]);result[key]=result[key][:a.limit]
  result['warning']='Default-profile static analysis, reconstructed compilation; lexical SQL/JSON candidates, not runtime coverage. Edge layout: peerId, peerShortName, peerPath, peerLine, peerIsMappedTest, callsitePath, callsiteLine, role, binding.'
 print(json.dumps(result,ensure_ascii=False,separators=(',',':')))
if __name__=='__main__':main()
