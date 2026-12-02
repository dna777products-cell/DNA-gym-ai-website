# Proposed Australian legal pages

These files are for review. They are not the live site.

`public/` is the folder Cloudflare Pages publishes. Nothing in `proposed/` is inside `public/`, so merging this branch does not change https://dnagymai.com.

Do not copy these pages into `public/` until:

1. The remaining square-bracket items are filled from real records. The Sydney database region, the seven-day backup retention, and the Resend processing locations are already filled. The ABN number, any business address, and the processing countries for Supabase’s other processors, Cloudflare, Apple and Google are not.
2. An Australian solicitor has reviewed them.
3. The iPhone app records age confirmation and acceptance for every way a person can enter, and the in-app text is the same version as the site.
4. You explicitly approve publication.

The pages say they have not been legally reviewed. Do not remove that sentence before a solicitor has actually reviewed them.

Preview from this repository:

```bash
python3 -m http.server 8080 --directory proposed/public
```

Open the local address the server prints. That preview is not dnagymai.com.
