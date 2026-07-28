# Netflix Never Pauses

> Because your binge shouldn't either.

A Chrome extension that prevents Netflix from pausing when you switch tabs. Keep watching, keep listening — multitask freely without interruptions.

## Features

- Prevents video pause on tab switch
- Blocks Page Visibility API detection
- Intercepts `addEventListener` before Netflix registers its listeners
- Works with `document_start` timing (runs before the page loads)
- Simple ON/OFF toggle in popup

## Installation (Developer Mode)

1. Download or clone this repository:
   ```bash
   git clone https://github.com/mango.dev.35/netflix-never-pauses.git
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable **Developer mode** (top right toggle)

4. Click **"Load unpacked"** and select this folder

5. Navigate to Netflix, click the extension icon, and toggle it ON

## How It Works

The extension uses three key techniques:

| Technique | Purpose |
|-----------|---------|
| `run_at: document_start` | Executes before Netflix loads |
| `addEventListener` interception | Blocks visibility/focus events from being registered |
| Property overrides | `visibilityState`, `hidden`, `hasFocus` always report active |

## Permissions

| Permission | Why |
|------------|-----|
| `storage` | Save ON/OFF state |
| `activeTab` | Access current tab |
| `scripting` | Inject content scripts |

## Privacy

This extension does **not** collect, store, or transmit any user data. All functionality runs locally in your browser.

## Disclaimer

This extension is provided for **educational and personal use only**.

- Not affiliated with Netflix, Inc.
- Use at your own risk
- May violate Netflix's Terms of Service
- The developer assumes no liability for any consequences

By using this software, you agree that you are solely responsible for any outcomes.

## License

[MIT](LICENSE)

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

Made with care for uninterrupted streaming.
