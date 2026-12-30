# dsh-assistant-text-tone

An unofficial third-party plugin for DeepSeek Harness (DSH) that softens assistant reply text in the Web UI's dark theme.

[繁體中文](#繁體中文)

## What it does

DSH renders assistant replies with the theme's primary text token. In the dark theme, that token is nearly white (`rgb(249, 250, 251)`). This plugin overrides the token inside assistant reply nodes so those replies use a softer gray; the color is configurable (default `rgb(190, 195, 202)`).

It changes the theme's primary text color only inside assistant reply nodes in the dark theme. User messages and other interface text keep the theme color. The plugin injects CSS and makes no network requests, collects no data, and does not change the session log, model requests, or user files.

## Install

Requires DSH `^0.4.1-alpha.1`. Version 0.4.0 was tested with DSH `0.4.1-alpha.1`.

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

## Configure

The plugin has one configuration field, `color`, the CSS color of assistant reply text in the dark theme (default `rgb(190, 195, 202)`). Change it in DSH: open **Plugins**, open **Soft assistant text**, show its **Settings** tab, enter the color under "Assistant reply color", and choose **Save**. The same form is on the row's configuration page. Accepts a hex color, a CSS color function such as `rgb()` or `hsl()`, or a color name. The value is saved in the profile's configuration and takes effect on the next page load; DSH does not need to restart.

## How it works

The package is a Host-only DSH bundle. Its Host plugin listens for the Web server's `webserver/index-inject` event and adds this style to the page:

```css
body[data-ds-dark-theme] [data-chat-flow-kind="assistant-step"] {
  --dsw-alias-label-primary: rgb(190, 195, 202);
}
```

`body[data-ds-dark-theme]` limits the override to the dark theme. `[data-chat-flow-kind="assistant-step"]` selects the chat node that renders assistant replies. The custom property inherits to the reply text, which uses `var(--dsw-alias-label-primary)`.

The plugin exports a `Config` schema with the volatile `color` field, and its client module registers the configuration form of the row on the Plugins page. The default comes from the `ASSISTANT_TEXT_COLOR` constant in `index.js`; the default value is used when the profile sets no `color`.

## Compatibility

The bundle declares `engines.dsh` as `^0.4.1-alpha.1`. It relies on DSH's `webserver/index-inject` event and the `data-chat-flow-kind="assistant-step"` attribute; later DSH versions may change these.

This is an unofficial community plugin and is not part of the DeepSeek Harness project.

## License

MIT

## 繁體中文

這是一個 DeepSeek Harness（DSH）的第三方外掛，用來把 DSH Web UI 深色主題下 AI 助理的回覆文字調柔和一點。

DSH 在深色主題下用近乎純白的 `rgb(249, 250, 251)` 顯示助理回覆。這個外掛只針對 assistant 回覆所在的聊天節點，把主要文字顏色改成柔和的灰色，顏色可設定（預設 `rgb(190, 195, 202)`）；使用者訊息與其他介面文字維持原本的主題顏色。外掛只注入 CSS，不連網、不收集資料，也不會改動 session log、模型請求或使用者檔案。

### 安裝

需要 DSH `^0.4.1-alpha.1`；0.4.0 版在 `0.4.1-alpha.1` 上測試過。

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

### 設定

外掛有一個設定欄位 `color`，也就是深色主題下助理回覆文字的 CSS 顏色（預設 `rgb(190, 195, 202)`）。在 DSH 的 **Plugins** 頁面打開 **Soft assistant text**，切到 **Settings** 分頁，在「助理回覆顏色」填入顏色並按 **Save**；該列自己的設定頁也有同一個表單。可接受十六進位色碼、`rgb()` 或 `hsl()` 等 CSS 顏色函式，或顏色名稱。值會存進 profile 的設定，下一次開啟頁面就會套用，不需要重啟 DSH。

### 限制

外掛依賴 DSH 的 `webserver/index-inject` 事件與 `data-chat-flow-kind="assistant-step"` 屬性，未來的 DSH 版本如果改了這些介面，外掛也需要跟著更新。
