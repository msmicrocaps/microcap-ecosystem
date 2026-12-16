# December 2026 private PDF storage

1. In Vercel Storage, create a **Private** Blob store connected to the project for Preview and Production. Vercel provisions BLOB_READ_WRITE_TOKEN.
2. Upload the eight files at the store root with exact names: POWW.pdf, INXSF.pdf, SYRA.pdf, CNO.V.pdf, ASYS.pdf, TGEN.pdf, ELWT.pdf, BOF.pdf. Do not add random suffixes. Set content type application/pdf.
3. Set RESEARCH_BLOB_HOST in Preview and Production to the store's private hostname (for example, example.private.blob.vercel-storage.com), without https:// or a path.
4. Redeploy dev, unlock the research page, test View PDF and Download. Verify /api/research-pdf?symbol=POWW rejects a fresh browser with no session.
5. Merge dev to main only after verification.

No PDFs should be committed to public GitHub. The route validates the existing research cookie and only permits the eight known filenames. No private storage URLs or tokens are sent to the browser. The mystery stock remains Coming Soon.
