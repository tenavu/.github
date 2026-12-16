# tenavu brand assets

Exports of the tenavu marks drawn by [`@brunosouzas/signwright`](https://www.npmjs.com/package/@brunosouzas/signwright)
**0.28.0** ([ADR 0021, marks in two forms](https://github.com/brunosouzas/signwright/blob/main/docs/adr/0021-marks-in-two-forms.md)): a plug
with a `t` cut out, or with the sign of one product. The favicon is the letter and its moon.
Nothing here is drawn by hand: change a spec and rebuild.

The marks in `svg/`, `png/` and `specs/` are **not** under Apache-2.0 (the build code is): see [TRADEMARKS.md](../TRADEMARKS.md).

## Files

| File | Size | Where it is used |
|---|---|---|
| [`png/avatar-500.png`](png/avatar-500.png) | 500x500 | GitHub organization avatar |
| [`png/app-icon-512.png`](png/app-icon-512.png) | 512x512 | Logo of the release GitHub App (no product sign: GitHub crops it to a circle) |
| `svg/connector-icon-<sign>.svg`: [`log`](svg/connector-icon-log.svg), [`errors`](svg/connector-icon-errors.svg), [`audit`](svg/connector-icon-audit.svg), [`breaker`](svg/connector-icon-breaker.svg) | vector | Copied to `icon/icon.svg` of `tenavu-logger`, `tenavu-errors`, `tenavu-audit` and `tenavu-circuit-breaker`, for Anypoint Studio and Exchange |
| [`svg/favicon.svg`](svg/favicon.svg), [`png/favicon-32.png`](png/favicon-32.png) | 32x32 | Not used yet: [tenavu.com](https://tenavu.com) draws its own favicon |
| [`png/apple-touch-icon-180.png`](png/apple-touch-icon-180.png) | 180x180 | `apple-touch-icon.png` of tenavu.com |
| `png/social-<repository>-1280x640.png` (`social-github` is `tenavu/.github`) | 1280x640 | Social preview of each repository |
| [`png/og-1200x630.png`](png/og-1200x630.png) | 1200x630 | `og:image` of tenavu.com |
| [`svg/banner-light.svg`](svg/banner-light.svg), [`svg/banner-dark.svg`](svg/banner-dark.svg) | 1200x420 | Organization profile ([`profile/README.md`](../profile/README.md)), one per colour scheme |
| [`svg/family-wide.svg`](svg/family-wide.svg), [`svg/family-standing.svg`](svg/family-standing.svg) | 930 and 342 wide | The diagram of the profile, from one spec (`family.json`): wide, and standing for a phone |

`svg/` also holds the vector source of each PNG.

GitHub has no API for three of these, so the owner uploads the PNG by hand after a change: the social
preview (the repository's **Settings** > **General** > **Social preview**), the avatar (the
organization's **Settings** > **General** > **Profile picture**) and the App's logo (the App's **General** >
**Display information**).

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
