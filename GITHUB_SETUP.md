# Publish VFSM on GitHub Pages

These steps use the account **vfsmcircle**. The screenshot supplied during setup shows the repository **vfsm-tech.github.io**. This is a project repository, not a custom domain.

## Upload the prepared website

1. Extract `VFSM_Website_Starter.zip` on your computer.
2. Open your GitHub repository and select **Add file → Upload files**.
3. Drag the extracted **contents** into the upload area, including `index.html`, the other HTML files, and the `assets` and `content` folders. Do not upload only the ZIP or an extra outer folder.
4. Use the commit message `Add VFSM website preview` and select **Commit changes**.
5. Confirm that `index.html` is at the repository root, alongside `README.md`.

The included README may replace the initial placeholder README. All included files belong to the website; the package contains no CANova application source or firmware.

## Enable Pages

1. Open the repository's **Settings**.
2. Choose **Pages** from the sidebar.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose branch **main** and folder **/(root)**, then select **Save**.
5. Wait for the Pages deployment to finish. The Actions tab shows the deployment status; the Pages settings will display **Visit site** when ready.

With the repository name shown in your screenshot, the expected project URL is:

`https://vfsmcircle.github.io/vfsm-tech.github.io/`

This is the expected URL after a successful deployment, not a claim that it is already live.

## Optional: a shorter repository name

Before or after uploading, open **Settings → General → Repository name**, change it to `vfsm-tech`, and select **Rename**. With Pages enabled, the expected project URL becomes:

`https://vfsmcircle.github.io/vfsm-tech/`

The shortest default account-site URL, `https://vfsmcircle.github.io/`, requires a repository named exactly `vfsmcircle.github.io`.

The displayed site name **VFSM Engineering** is independent of the repository name. A name such as `vfsm.tech.github.io` entered in the repository field does not reserve that domain.

## Optional: a custom domain later

A domain you own, such as a chosen `.com` or `.tech` domain, can be connected to GitHub Pages. Do not add a custom domain or DNS records until you have registered and verified ownership. Availability and registration prices have not been checked.

## Update the site

Edit the relevant HTML page for fixed wording. Edit `content/en.js` for LinkedIn resources, video/gallery entries, and product assets. Commit your edits to `main`; Pages will publish that branch again.

For regular updates on Windows, GitHub Desktop can clone this same website repository. Copy changes into that clone, review them, commit, and push. Keep the commercial CANova and firmware repositories separate.

## Official reference

- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages

Instructions checked on 9 December 2026.
