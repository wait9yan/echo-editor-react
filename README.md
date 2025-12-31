# Echo Editor React

基于 React、Tiptap 和 shadcn/ui 的现代 WYSIWYG 富文本编辑器。
从 [echo-editor](https://github.com/LeeAt67/echo-editor) 重写而成的 React 版本。

## 特性

- 🎨 基于 shadcn/ui 的现代 UI 设计
- 🔧 可扩展的 Tiptap 插件架构
- 🌙 暗黑模式支持
- 🎯 多主题配色
- 🌍 国际化支持 (中文/英文)
- 📱 响应式设计

## 安装

```bash
pnpm install
```

## 开发

```bash
pnpm dev
```

## 构建库

```bash
pnpm build:lib
```

## 可用扩展

- `BaseKit` - 基础功能 (文档、段落、文本、占位符等)
- `History` - 撤销/重做
- `Bold` - 粗体
- `Italic` - 斜体
- `Underline` - 下划线
- `Strike` - 删除线
- `Code` - 行内代码
- `Heading` - 标题
- `Blockquote` - 引用
- `BulletList` - 无序列表
- `OrderedList` - 有序列表
- `TaskList` - 任务列表
- `Link` - 链接
- `Image` - 图片
- `Table` - 表格
- `TextAlign` - 文本对齐
- `HorizontalRule` - 水平分隔线
- `Clear` - 清除格式
- `Fullscreen` - 全屏

## Props

| 属性        | 类型                       | 默认值    | 说明            |
| ----------- | -------------------------- | --------- | --------------- |
| value       | string \| JSONContent      | ''        | 编辑器内容      |
| output      | 'html' \| 'json' \| 'text' | 'html'    | 输出格式        |
| extensions  | AnyExtension[]             | []        | Tiptap 扩展列表 |
| disabled    | boolean                    | false     | 是否禁用编辑    |
| hideToolbar | boolean                    | false     | 是否隐藏工具栏  |
| dark        | boolean                    | undefined | 暗黑模式        |
| theme       | Theme                      | 'zinc'    | 主题颜色        |
| maxWidth    | string \| number           | undefined | 最大宽度        |
| minHeight   | string \| number           | undefined | 最小高度        |
| maxHeight   | string \| number           | undefined | 最大高度        |
| onChange    | (value) => void            | -         | 内容变化回调    |

## 技术栈

- React 19
- Tiptap 2.x
- shadcn/ui (Radix UI)
- Tailwind CSS
- Zustand (状态管理)
- TypeScript

## License

MIT
