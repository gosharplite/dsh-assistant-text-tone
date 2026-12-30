# dsh-assistant-text-tone

An unofficial third-party plugin for DeepSeek Harness (DSH) that softens assistant reply text in the Web UI's dark theme.

[繁體中文](#繁體中文)

## What it does

DSH renders assistant replies with the theme's primary text token. In the dark theme, that token is nearly white (`rgb(249, 250, 251)`). This plugin overrides the token inside assistant reply nodes so those replies use a softer gray, `rgb(190, 195, 202)`.

It changes the theme's primary text color only inside assistant reply nodes in the dark theme. User messages and other interface text keep the theme color. The plugin injects CSS and makes no network requests, collects no data, and does not change the session log, model requests, or user files.

## Install

Requires DSH `^0.4.1-alpha.1`. Version 0.1.0 was tested with DSH `0.4.1-alpha.1`.

1. Clone this repository:
   ```sh
   git clone https://github.com/gosharplite/dsh-assistant-text-tone.git
   ```
2. In DSH, open **Plugins** and choose **Add plugin**, then select the cloned directory.
3. Reload the DSH page. On a profile without configuration hot reload, restart DSH after installation.

Alternatively, install from GitHub with the CLI:

```sh
dsh plugin --profile web add github:gosharplite/dsh-assistant-text-tone
```

Reload the DSH page afterwards; on a profile without configuration hot reload, restart DSH.

The plugin applies to the profile where it is installed. To remove it, disable or remove the bundle in **Plugins**.

## How it works

The package is a Host-only DSH bundle. Its Host plugin listens for the Web server's `webserver/index-inject` event and adds this style to the page:

```css
body[data-ds-dark-theme] [data-chat-flow-kind="assistant-step"] {
  --dsw-alias-label-primary: rgb(190, 195, 202);
}
```

`body[data-ds-dark-theme]` limits the override to the dark theme. `[data-chat-flow-kind="assistant-step"]` selects the chat node that renders assistant replies. The custom property inherits to the reply text, which uses `var(--dsw-alias-label-primary)`.

The tone is fixed in `index.js` (`ASSISTANT_TEXT_COLOR`). Changing it is currently a source edit followed by reinstalling the bundle.

## Compatibility

The bundle declares `engines.dsh` as `^0.4.1-alpha.1`. It relies on DSH's `webserver/index-inject` event and the `data-chat-flow-kind="assistant-step"` attribute; later DSH versions may change these.

This is an unofficial community plugin and is not part of the DeepSeek Harness project.

## License

MIT

## 繁體中文

這是一個 DeepSeek Harness（DSH）的第三方外掛，用來把 DSH Web UI 深色主題下 AI 助理的回覆文字調柔和一點。

DSH 在深色主題下用近乎純白的 `rgb(249, 250, 251)` 顯示助理回覆。這個外掛只針對 assistant 回覆所在的聊天節點，把主要文字顏色改成 `rgb(190, 195, 202)`；使用者訊息與其他介面文字維持原本的主題顏色。外掛只注入 CSS，不連網、不收集資料，也不會改動 session log、模型請求或使用者檔案。

### 安裝

需要 DSH `^0.4.1-alpha.1`；0.1.0 版在 `0.4.1-alpha.1` 上測試過。

1. 先 clone 這個 repo：
   ```sh
   git clone https://github.com/gosharplite/dsh-assistant-text-tone.git
   ```
2. 在 DSH 的 **Plugins** 頁面選 **Add plugin**，選擇 clone 下來的目錄。
3. 重新整理 DSH 頁面；如果該 profile 沒有設定熱重載，則重啟 DSH。

也可以用 CLI 直接從 GitHub 安裝：

```sh
dsh plugin --profile web add github:gosharplite/dsh-assistant-text-tone
```

安裝後重新整理 DSH 頁面；如果該 profile 沒有設定熱重載，則重啟 DSH。

外掛會套用到安裝它的那個 profile。要移除時，在 **Plugins** 停用或移除這個 bundle。

### 限制

這個版本的文字顏色固定在 `index.js` 的 `ASSISTANT_TEXT_COLOR`；要換顏色目前需要改原始碼再重新安裝。外掛依賴 DSH 的 `webserver/index-inject` 事件與 `data-chat-flow-kind="assistant-step"` 屬性，未來的 DSH 版本如果改了這些介面，外掛也需要跟著更新。
