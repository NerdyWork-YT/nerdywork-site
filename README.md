# Nerdywork

Official static website for [Nerdywork](https://www.youtube.com/@nerdywork) (`nerdywork.com`).

The site is plain HTML, CSS, and JavaScript. Paths are relative (`./assets/...`) so the same files work at:

- `https://nerdywork-yt.github.io/nerdywork-site/`
- `https://nerdywork.com/` after the custom domain is attached

There is **no `CNAME` file yet**. `nerdywork.com` is still mid-transfer, and adding `CNAME` now would break the `github.io` preview URL.

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

## Enable GitHub Pages

1. Open the repo on GitHub: [NerdyWork-YT/nerdywork-site](https://github.com/NerdyWork-YT/nerdywork-site).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Merge to `main`, or run the **Deploy GitHub Pages** workflow from the Actions tab (`workflow_dispatch`).
5. If the first deploy ran before Pages was enabled, open the failed **Deploy GitHub Pages** run and choose **Re-run jobs**.
6. The preview URL is `https://nerdywork-yt.github.io/nerdywork-site/`.

The workflow lives at [`.github/workflows/pages.yml`](.github/workflows/pages.yml) and uses the official Pages actions: `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`.

## Later: custom domain `nerdywork.com`

Do this only after DNS has moved to Porkbun and you are ready to cut the site over.

1. Add a `CNAME` file in the repo root containing exactly:

   ```
   nerdywork.com
   ```

2. In Porkbun DNS, point the apex at GitHub Pages:

   - `A` `@` → `185.199.108.153`
   - `A` `@` → `185.199.109.153`
   - `A` `@` → `185.199.110.153`
   - `A` `@` → `185.199.111.153`
   - `CNAME` `www` → `nerdywork-yt.github.io`

3. In **Settings → Pages**, set the custom domain to `nerdywork.com` and enable **Enforce HTTPS** after the certificate is issued.

Until that cutover, leave Pages on the `github.io` project URL and do not add `CNAME`.

## Contact

Sponsor and business email: [contact@nerdywork.com](mailto:contact@nerdywork.com)
