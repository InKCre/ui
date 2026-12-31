# ![InKCre UI](.github/banner.svg)

**English** · [简体中文](README.zh-CN.md)　 [![GitHub Actions](https://github.com/InKCre/ui/actions/workflows/ci.yml/badge.svg)](https://github.com/InKCre/ui/actions/workflows/ci.yml)

**Build an [InKCre](https://github.com/InKCre) app or extension with the same components used in the [web app](https://github.com/InKCre/impl-ts).** This repository maintains the Vue library, design tokens and brand assets.

[Browse components](https://design.inkcre.dev/) · [Use `@inkcre/ui-web`](packages/web/README.md) · [Contribute](CONTRIBUTING.md)

## Choose the right starting point

- **Building a screen?** Find a working example in the catalog, then check [component usage](packages/web/skills/ui-web/SKILL.md) and [package installation](CONTRIBUTING.md#public-package-delivery).
- **Changing shared styles?** Read the [design principles](DESIGN.md) and [token guide](tokens/tokens.md) before changing color, type or spacing.
- **Using the logo?** Choose the [asset](assets/logo/README.zh-CN.md) for your display size and background.

<details>
<summary>Preview the official logo variants</summary>

![Four logo variants on light and dark backgrounds at different sizes](assets/logo/InKCre-logo-pack-preview.png)

</details>

## Work on the library

Follow the [contribution guide](CONTRIBUTING.md). From the repository root, run `pnpm install --frozen-lockfile`, then `pnpm story:dev` to preview the components. Run `pnpm check` before submitting a change.
