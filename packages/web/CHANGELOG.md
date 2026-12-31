# @inkcre/ui-web

## 2.7.1

### Patch Changes

- b2482a1: 收敛随包设计、样式与升级指引，组件用法从实际示例和随包技能取得。
- 61bdd83: 修复只读密码的显示与遮蔽，关闭显隐入口后恢复遮蔽。弹层内聚焦提示触发控件时，按 Escape 逐层退出。

## 2.7.0

### Minor Changes

- 0219fd4: 新增隔离的 HTML／GFM 阅读组件，保留代码、表格、链接并阻止内容脚本和资源自动加载。

  同时将消费者已采用的一行 InkInput 修复纳入源码，避免新包升级后恢复普通可编辑输入的重复值与 ID。

## 2.6.0

### Minor Changes

- a43c873: 纳入 InKCre Logo Pack，随包交付 SVG、PNG、消费说明和清单，通过 `@inkcre/ui-web/logo/*` 提供公开静态资源入口，新增 SwiftPM 资源 product；版本 ZIP 作为 GitHub Release 附件，App Icon 由消费者制作。

### Patch Changes

- a43c873: 修正 Agent 组件选型和表单示例说明，按实际版本整理迁移要求；API 参考从签名补出组件本地类型结构，明确与包根导出类型的区别，并移除重复的组件误用汇总及消费者入口中的维护指令。

  迁移指南增加统一的下一版本区，由现有版本准备命令自动归档，并在发布前检查待定内容已处理。

## 2.5.0

### Minor Changes

- 207bec8: Remap the InkSwitch size scale so `md` matches the previous `sm` dimensions (80x24), `lg` matches the previous `md` (100x36), and `sm` gets smaller (64x24). The base/xs tier shrinks to 48x20. This is a visual change for consumers relying on the old `md`/`lg` rendered sizes; the `md` default was oversized relative to the label font and surrounding form controls.

## 2.4.0

### Minor Changes

- c285228: Add a password visibility toggle to InkInput with localized labels (via useOptionalI18n), and improve ARIA associations across InkInput and InkTabs.

## 2.3.0

### Minor Changes

- aac4032: InkImage 展开视图支持围绕指针连续缩放、拖拽平移、双指捏合、双击 / 双点与键盘浏览；100% 作为快捷比例，允许继续放大到 800%。图片、长说明和固定操作区分开布局，保留加载与错误反馈、原生模态、Escape、焦点恢复及现有公开接口；修复空白关闭并避免拖动后的误关闭。

## 2.2.1

### Patch Changes

- cefb172: AutoForm 的普通 nullable 文本直接显示输入，未编辑时保留 null；清空值使用字段旁次级动作。Boolean 字段改用现有小号开关。

## 2.2.0

### Minor Changes

- c3f2370: 新增 InkLoading 行内 spinner、可见 label 与 InkSkeleton，等待图形响应减少动态效果偏好。Dialog 保留提交期间交互锁，只有执行动作显示 loading；自定义 footer 通过槽状态显式绑定。五个 spacing Token 改为 rem，Figma 导入拒绝单位回退，并同步组件示例与消费者迁移说明。

### Patch Changes

- c3f2370: 为 Dropdown 搜索区增加内边距、前缀搜索图标和键盘焦点反馈，使空搜索框的用途可辨认。

## 2.1.1

### Patch Changes

- 905ce44: Use InkButton for InkAutoForm array and nullable-field actions.

## 2.1.0

### Minor Changes

- 510d3cf: Extend InkAutoForm for nested configuration schemas, embedded use, and password hints; add controlled InkTabs.

## 2.0.1

### Patch Changes

- 70dadf3: 将 DESIGN.md 调整为共同设计总纲与按任务阅读的入口，分别维护设计立场、视觉语言、页面组合和判断依据，使设计选择与理由便于按任务查阅。

  明确局部等宽混排、中性灰与少量彩色重点、默认直角、平面层次和空间节奏，并补充内容取舍、按状态与层级呈现及中西文排印参考。

  设计正文和带有适用范围说明的实例图片随包交付，消费与维护入口同步更新；生成和安装包检查覆盖整组文件、内容及相对链接。

- a7bf8eb: 修复 Header 默认菜单图标被按钮透明背景覆盖而不可见的问题。按钮与装饰图标分别负责交互和绘制，保留菜单名称、键盘操作及 menu-click 事件。
- d1e4429: 浅深主题的主动作与 Switch 采用中性灰配对，深色基底与相邻表面缩小明暗跳变；危险按钮使用灰红底色，需要注意的反馈文字采用较纯的绿、金黄、蓝和红。同步普通、悬停、按下、等待及反色文字的配对，并缩小覆盖层阴影的偏移与模糊范围。

  保留公开角色与调用方式，品牌基础色映射到中性色阶；危险动作底色与错误前景分别维护。按用途区分语义文字与动作底色，修正默认成功着色的指南、Agent 配方和表单示例。

- a5df670: Switch 普通状态文案采用系统 UI 字体，继续由两种文案共同维持切换与等待时的轨道宽度。AutoForm 根级错误容器采用默认直角轮廓。

  同步 AutoForm 和 Image 示例的字体、主题配色与轮廓，图片示例使用准确的替代文字、持续可见的查看提示和可实际下载的原图链接。

## 2.0.0

### Major Changes

- 2b553ab: 完善主题与控件基础契约：显式按钮提交、日期确认草稿、原生模态焦点、schema 实例隔离及原始 JSON 编辑模型；同步迁移指南与校验状态。
  - InkButton 默认原生类型为 button，提交改用 nativeType="submit"；Vue peer 收紧到 ^3.5.25。
  - InkJsonEditor 的模型改为原始文本。下游必须使用字符串草稿，监听 validation，仅在 valid=true 且 text 与草稿一致时解析和保存，不能在模型 setter 中直接 JSON.parse。
  - InkPicker 在确认后才更新 Date，取消丢弃草稿。Popup/Scrim 使用原生 dialog，保留 scrim=false 非模态行为；消费者需提供可访问名称。
  - 修复无效 Token 引用、显式主题优先级和阴影单位，将内置图标及工具类纳入包 CSS，关闭 UnoCSS preflight；完善字段关联、键盘操作、异步竞态与失败事件。
  - AutoForm 保留已有值，正确处理数字和日期字符串；schema 服务配置及缓存按实例隔离，保护调用方 schema，根级错误和服务不可用均可见。

  具体迁移步骤见随包 MIGRATION.md；本 changeset 不表示下游已经升级。

- 2b553ab: 统一文本角色、主题语义和运行时 Token 读取，迁移可增长控件及随包使用指南。
  - 文本尺寸使用 rem 和比例行高，统一系统 UI／mono 家族；移除 label-sm 及独立复合角色，新增 body-sm/body-md/title-lg。Sass 与 Uno 完整读取文本角色及 space/radius 的运行时变量。
  - text.primary/danger-on 改为 on-primary/on-danger，移除语义含糊的 muted 颜色，补齐反馈前景和保留 alpha 的遮罩。按 MIGRATION.md 逐处迁移颜色用途、Sass 调用和旧 CSS 覆盖。
  - 控件允许随文本增长，Switch 状态文案不再引起宽度跳动，Button pending 保留标签与相邻 spinner；Textarea 普通文本默认 sans，代码显式 mono。
  - Figma 仅提议已知路径值更新，保留仓库契约并要求显式发布分类。样式指南及随包 Skill 提供默认组合、覆盖范围和迁移路径。

- 2b553ab: 完善面向消费者与维护者的设计和 API 文档，并校准独立安装契约。
  - 随包交付同源 DESIGN.md，补齐模型、类型、默认值、事件与插槽参数，完整配方直接来自可检查的 Story 源文件。
  - 内部编辑器、JSON 服务、VueUse 和日期依赖由包自行安装，路由适配器不再要求 vue-router peer，UnoCSS 继续为可选集成。
  - Vue 最低版本改为 3.5.25，以匹配实际生成声明；升级时同时校准 Vue。包契约使用独立安装并关闭 skipLibCheck 验证公开入口。
  - 修正组件注册表的声明展开，并直接生成 Uno preset 声明，避免公开入口不必要地依赖配置工具类型。

### Patch Changes

- 2b553ab: 校准 Web 包安装、样式与迁移指南，修正开发约定和生成物维护入口。

## 1.4.0

### Minor Changes

- 5b9072d: Add modeless InkPopup rendering through the backward-compatible `scrim` prop.

## 1.3.1

### Patch Changes

- 5c9e3d0: Document the consumer-owned local source loop and make the source entry compatible with strict consumer type graphs.

## 1.3.0

### Minor Changes

- f9a65a3: Give the web package first-class Oxc and native TypeScript development
  workflows, and replace the non-discoverable `agent-skills/` folders with the
  installed, validated `@inkcre/ui-web#ui-web` TanStack Intent skill.

### Patch Changes

- b1e0d6a: Fix uncontrolled image expansion and reliable scrim close-button behavior.
- 322dcf6: Move GitHub Packages routing and repository metadata to the publishable package.
- 5d05693: Publish the renamed web UI package with complete exports, deterministic generation, packed-consumer verification, and a categorized Histoire catalog.

## 1.2.2

### Patch Changes

- e74f929: Add InkImage and InkScrim

## 1.2.1

### Patch Changes

- 1856fb9: Update InkDropdown: add stepping
- 582944b: Update InkDropdown: support arrow up/down navigation
- ebd2b76: Fix: InkDialog open issue
- 7d445ad: upd(InkButton): support prop `icon` and rename `icon` type to `square`
- dd9e768: Update style: add UnoCSS preset
- 60abffb: Update InkDropdown: support incremental search

## 1.2.0

### Minor Changes

- 31b01fd: Add internationalization support with vue-i18n. Library now supports en and zh-CN locales, with consumers able to provide their own i18n instance.

### Patch Changes

- 6506b64: Update InkDropdown: load lazy options if modelValue is set
- f51bdf6: Fix InkButton size style lost
- f9c5d5d: Fix: InkButton make breaking changes to prop `type`

## 1.1.6

### Patch Changes

- 8ebafb5: InkButton: move `type` to `theme`, add `type` icon
- 926f109: Fix inkLoading size not work
- 4b2e070: Add inkAutoForm
- aa19a81: Add inkPagination component with page buttons and prev/next navigation
- a42627f: Fix InkDropdown: display description

## 1.1.5

### Patch Changes

- 7882d27: Optimize histoire DX by adding necessary highlights back

## 1.1.4

### Patch Changes

- 083700b: Update InkDropdown: separate loader from options
- 89ef855: InkJsonEditor ensures modelValue is valid JSON string

## 1.1.3

### Patch Changes

- 467753c: Optimize histoire build size of web-design package (33mb -> 1.2mb)
- c663933: Add inkPlaceholder component for empty and error states

## 1.1.2

### Patch Changes

- 9aa3cae: Fix inkJsonEditor to react to schema changes. Added a watcher for the schema prop to reconfigure JSON validation and autocomplete when the schema updates.

## 1.1.1

### Patch Changes

- e0614a1: make InkHeader load page title from router automatically
- 52e5ce6: Fix inkJsonEditor collapse in popup
- 4fb87ce: Move styles to root.
- aaf60e8: Fix InkLoading flashing
- fca79fd: ref InkDialog to reuse InkPopup

## 1.1.0

### Minor Changes

- c4801e8: InkJsonEditor supports JsonSchema

### Patch Changes

- adea8b8: Add inkDialog component and loading state support for inkButton
- 32c8290: Add UnoCSS + mdi icons
