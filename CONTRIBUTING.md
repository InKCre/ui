# 参与贡献

保留各工作树自己的依赖与身份配置。与 TypeScript 消费者联调时从实际载入的来源取证；正式交付使用精确可追溯制品。[组织验证政策](https://github.com/InKCre/.github/blob/main/TESTING.md)

## Web 组件开发

在仓库根目录运行 `pnpm install --frozen-lockfile` 安装锁定依赖，运行 `pnpm check` 执行仓库检查。用 `pnpm story:dev` 预览组件故事，应用开发入口为 `pnpm dev`。

## 包版本与迁移说明

公开行为和随包内容变化由该包记录发布影响。兼容变化须给已安装消费者可执行的迁移路径。用从候选包安装的消费方验证公开交付，而非仅验证生产者代码。

## 品牌与设计令牌

原始标识改动核对来源、目标显示尺寸和实际制品。令牌编辑可由设计协作提出值的变化；加、删、改名或改类型属于明确的 API 变更，需要消费者参与。不得持续手改生成制品。

<a id="public-package-delivery"></a>
## 公开包交付

选择与消费者授权范围匹配的官方交付渠道。核对下载产物对应已选择的版本，安装验证同时检查制品来源。联邦宿主依赖的兼容范围保持明确。

运行 `bash scripts/check-swift-logo.sh` 可用独立 SwiftPM 可执行包导入候选的 `InKCreLogoAssets`，并从资源包读取 PNG。PR 和主分支交付使用现有 Ubuntu 检查任务，仅当 Swift 清单、模块、PNG 或消费者检查发生变化时运行。手动触发 `UI checks` 也会执行该检查。

<a id="github-packages-authentication"></a>
若使用受控包注册表，读权限通过本机或工作流管理。凭据不进入仓库和打包产物。
