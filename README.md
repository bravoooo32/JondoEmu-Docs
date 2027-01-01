# JondoEmu Technical Documentation - v0.1.1-alpha (V212)

Independent community documentation for JondoEmu, not an official project. Source snapshot: `41ae9815d52d44d9ccd346810010acb5da96aea5`.

## Deploy without a VPS
1. Review AUDIT.md and confirm rights to publish the documentation and any third-party content.
2. Create a separate GitHub repository. Extract this archive and commit its contents (including `.github/workflows/pages.yml`) to `main`.
3. Settings > Pages > Source: GitHub Actions.
4. Actions > Deploy documentation > Run workflow. Open the deployment URL.

## AI access
Copy either ready-to-use prompt from the [How to use with AI guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/how-to-use-ai.html).

Start with `public/llms.txt` and `public/docs/ai/manifest.json`. Fetch only relevant JSON shards. The local API and MCP are distributed separately; this static site does not host them.

## Limitations
12,638 indexed methods; 1,531 overlap documentary references. Neither is proof of functional coverage. Token savings are not validated. Browser and live deployment checks remain pending. Upstream MIT notice is retained; no new license is assigned to original documentation without owner approval.
