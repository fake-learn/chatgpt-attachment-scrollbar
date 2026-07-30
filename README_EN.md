<h1 align="center">chatgpt-attachment-scrollbar</h1>

<p align="center">
  <a href="README.md">简体中文</a> | <strong>English</strong>
</p>

When many files are attached in the ChatGPT composer, files at the end of the attachment list cannot be reached by scrolling, so this userscript displays a horizontal scrollbar whenever the attachments exceed the visible width, making every attached file easy to reach and manage.

## Preview

### Before

Files outside the visible width cannot be reached by scrolling.

![Before: files at the end of the list cannot be reached](image/before.png)

### After

A draggable horizontal scrollbar appears below the attachments when they exceed the visible width.

![After: a horizontal attachment scrollbar is visible](image/after.png)

## Installation

### Option 1: Import with Tampermonkey

1. Install Tampermonkey in Chrome or Edge.
2. Open the Tampermonkey dashboard.
3. Go to the **Utilities** tab.
4. Under **Import from file**, select `chatgpt-attachment-scrollbar.user.js`.
5. Review the script and select **Install**.
6. Open or refresh [ChatGPT](https://chatgpt.com/).

### Option 2: Paste Manually

1. Open the Tampermonkey dashboard.
2. Select **Create a new script**.
3. Delete the default template from the editor.
4. Copy and paste the entire contents of `chatgpt-attachment-scrollbar.user.js`.
5. Press `Ctrl+S` to save.
6. Open or refresh [ChatGPT](https://chatgpt.com/).

## Usage

1. Refresh ChatGPT after installing and enabling the userscript.
2. Attach multiple files in the composer.
3. When the attachments exceed the visible width, drag the scrollbar below them to reach the files at the end.

## License

This project is open source under the [MIT License](LICENSE).
