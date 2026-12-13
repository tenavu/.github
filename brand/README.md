# tenavu brand assets

Exports of the tenavu marks drawn by [`@brunosouzas/signwright`](https://www.npmjs.com/package/@brunosouzas/signwright)
**0.20.0** ([ADR 0013, one brand family](https://github.com/brunosouzas/signwright/blob/main/docs/adr/0013-one-brand-family.md)).
Nothing here is drawn by hand: change a spec and rebuild.

The marks in `svg/`, `png/` and `specs/` are **not** under Apache-2.0 (the build code is): see [TRADEMARKS.md](../TRADEMARKS.md).

## Files

| File | Size | Where it is used |
|---|---|---|
| [`png/avatar-500.png`](png/avatar-500.png) | 500x500 | GitHub organization avatar |
| [`png/app-icon-512.png`](png/app-icon-512.png) | 512x512 | Logo of the release GitHub App (no product sign: GitHub crops it to a circle) |
| [`svg/connector-icon-log.svg`](svg/connector-icon-log.svg) | vector | `icon/icon.svg` of `tenavu-logger`, shown in Anypoint Studio and Exchange |
| [`svg/favicon.svg`](svg/favicon.svg), [`png/favicon-32.png`](png/favicon-32.png) | 32x32 | Not used yet: [tenavu.com](https://tenavu.com) draws its own favicon |
| [`png/apple-touch-icon-180.png`](png/apple-touch-icon-180.png) | 180x180 | Not used yet: for tenavu.com |
| [`png/social-github-1280x640.png`](png/social-github-1280x640.png) | 1280x640 | Social preview of `tenavu/.github` |
| [`png/social-tenavu-contract-1280x640.png`](png/social-tenavu-contract-1280x640.png) | 1280x640 | Social preview of `tenavu/tenavu-contract` |
| [`png/social-tenavu-logger-1280x640.png`](png/social-tenavu-logger-1280x640.png) | 1280x640 | Social preview of `tenavu/tenavu-logger` |
| [`png/og-1200x630.png`](png/og-1200x630.png) | 1200x630 | Not used yet: for the `og:image` of tenavu.com |
| [`svg/banner-light.svg`](svg/banner-light.svg), [`svg/banner-dark.svg`](svg/banner-dark.svg) | 1200x420 | Organization profile ([`profile/README.md`](../profile/README.md)), one per colour scheme |

`svg/` also holds the vector source of each PNG.

## Rebuild

Node 22.12 or later, and Google Chrome or Chromium for the PNGs (`CHROME=<executable>` if it is
not in a usual place).

```bash
npm ci --prefix brand --ignore-scripts
```

```bash
npm run build --prefix brand
```

```bash
npm run check --prefix brand
```

`check` fails when a committed SVG is not what its spec draws; when a PNG is missing, has the
wrong size, was changed after the build or was not rendered from the current SVG (hashes in
`png-sources.json`); or when a file
in `svg/`, `png/` or `specs/` is not listed in `build.mjs`. SVGs are reproducible byte for byte;
PNG pixels depend on the browser version, so look at them after changing a spec.

A new repository gets its social preview from a new `specs/social-<repository>.json` and its
name in `SOCIAL` in `build.mjs`. Upgrading signwright is a change of its own: bump the exact version in
`package.json`, rebuild, and look at every render.

---

tenavu is not affiliated with or endorsed by Salesforce or MuleSoft. Mule and MuleSoft are
trademarks of Salesforce, Inc.
