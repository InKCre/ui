# ![InKCre UI](.github/banner.svg)

[English](README.md) · **简体中文**　 [![GitHub Actions](https://github.com/InKCre/ui/actions/workflows/ci.yml/badge.svg)](https://github.com/InKCre/ui/actions/workflows/ci.yml)

**为 [InKCre](https://github.com/InKCre) 开发应用或扩展时，可以复用 [Web 应用](https://github.com/InKCre/impl-ts)的 Vue 组件。** 这里也维护设计令牌和品牌素材。

[浏览组件](https://design.inkcre.dev/) · [使用 `@inkcre/ui-web`](packages/web/README.md) · [参与开发](CONTRIBUTING.md)

## 从哪里开始

- **要做一个界面？** 先从组件目录看实际交互，再查[组件用法](packages/web/skills/ui-web/SKILL.md)和[包安装指引](CONTRIBUTING.md#public-package-delivery)。
- **调整跨应用共用的颜色、字号或间距？** 先读[设计原则](DESIGN.md)和[设计令牌](tokens/tokens.md)。
- **使用标志？** 根据实际显示尺寸和背景[选取素材](assets/logo/README.zh-CN.md)。

<details>
<summary>查看官方标志的四种配色和尺寸示例</summary>

![InKCre 标志在不同背景和尺寸下的效果](assets/logo/InKCre-logo-pack-preview.png)

</details>

## 参与开发

按[贡献指南](CONTRIBUTING.md)在仓库根目录运行 `pnpm install --frozen-lockfile` 安装依赖。用 `pnpm story:dev` 预览组件，提交前运行 `pnpm check`。
