<h1 align="center">chatgpt-attachment-scrollbar</h1>

<p align="center">
  <strong>简体中文</strong> | <a href="README_EN.md">English</a>
</p>

当 ChatGPT 输入框中上传的附件较多时，无法滑动看到后面的文件，本脚本会在附件超出可见宽度时显示横向滚动条，方便拖动查看和管理全部附件。

## 效果对比

### 使用前

附件超出输入框宽度后，无法滑动看到后面的文件。

![使用前：无法查看后面的附件](image/before.png)

### 使用后

附件超出可见宽度时，输入框下方会显示可拖动的横向滚动条。

![使用后：显示附件横向滚动条](image/after.png)

## 安装

### 方法一：从 Tampermonkey 导入

1. 在 Chrome 或 Edge 中安装 Tampermonkey。
2. 打开 Tampermonkey 的“管理面板”。
3. 进入“实用工具”页面。
4. 在“从文件导入”处选择 `chatgpt-attachment-scrollbar.user.js`。
5. 确认脚本内容后点击“安装”。
6. 打开或刷新 [ChatGPT](https://chatgpt.com/)。

### 方法二：手动粘贴

1. 打开 Tampermonkey 管理面板。
2. 点击“添加新脚本”。
3. 删除编辑器中的默认模板。
4. 复制 `chatgpt-attachment-scrollbar.user.js` 的全部内容并粘贴。
5. 按 `Ctrl+S` 保存。
6. 打开或刷新 [ChatGPT](https://chatgpt.com/)。

## 使用说明

1. 安装并启用脚本后刷新 ChatGPT。
2. 在输入框中上传多个文件。
3. 附件超出可见宽度时，拖动下方的滚动条查看后面的文件。

## 开源协议

本项目基于 [MIT License](LICENSE) 开源。
