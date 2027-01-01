# JondoEmu Technical Documentation - v0.1.3-alpha (V214)

Independent community documentation for JondoEmu, not an official project. Source snapshot: `41ae9815d52d44d9ccd346810010acb5da96aea5`.

## Upgrade an existing V213 GitHub Pages repository
1. Keep the existing repository and all current files. Extract the V214 overlay into its root (merge folders / replace matching files only). Do **not** delete the existing public directory.
2. Review the change list, V214-REPORT.md and AUDIT.md. Commit and push via GitHub Desktop.
3. Keep the existing GitHub Actions Pages configuration. Wait for the deployment to succeed, then open `/llms.txt` and `/docs/impact-v214.html` on your published site.
4. For a fresh install, first deploy complete V212 and V213; this V214 archive is an overlay, not a standalone site.

## AI access
Copy either ready-to-use prompt from the [How to use with AI guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/how-to-use-ai.html).

Start with `public/llms.txt`, then one V213 fast index and one card. For impact/change use V214 topic records or exact method, see public/docs/ai/impact/README.md. Fall back to V212 indexes as needed. The local API and MCP are distributed separately; this static site does not host them.

## Limitations
12,638 indexed methods; 1,531 overlap documentary references. Neither is proof of functional coverage. V213 retrieval benchmark is not an end-to-end AI billing benchmark. V214 uses a previous reconstructed default-profile Roslyn index with 1,021 diagnostic errors; methods and relationships are not runtime coverage. V214 deployment is pending. Upstream MIT notice is retained; no new license is assigned to original documentation without owner approval.
