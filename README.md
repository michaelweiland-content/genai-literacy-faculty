# GenAI Literacy for Faculty — website

A self-contained static website of the course: six module pages, captioned videos with transcripts, interactive labs, and required practices.

## Publish with GitHub Pages
1. Create a GitHub repository and upload everything in this folder (keep the folder structure; include the hidden `.nojekyll` file).
2. In the repository, go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. After a minute or two the site is live at `https://<your-account>.github.io/<repository-name>/`.

## Notes
- Activities run in preview mode: feedback and saving in the browser work; Canvas (SCORM) completion is not recorded.
- Rebuild from the course files with `python3 tools/site/build_site.py` (run in the FACULTY COURSE folder).
