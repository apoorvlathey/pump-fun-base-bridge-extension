# Pump.fun Bridge to Base Extension

A browser extension that adds a "Bridge to Base" button on pump.fun coin pages, allowing users to quickly bridge their tokens to Base chain via Flaunch.

## Features

- Automatically detects when you're on a pump.fun coin page
- Injects a "Bridge to Base" button next to the Share button
- Extracts the Solana token address from the URL
- Links directly to the Flaunch bridge with the token pre-filled

## Installation

### Chrome / Brave / Edge

1. **Generate Icons** (required for first-time setup):
   - You need PNG icons at 16x16, 48x48, and 128x128 pixels
   - Place them in the `icons/` folder as `icon16.png`, `icon48.png`, `icon128.png`
   - You can use any image or the Base logo

2. **Load the Extension**:
   - Open your browser and go to `chrome://extensions/` (or `brave://extensions/` for Brave)
   - Enable "Developer mode" (toggle in the top right)
   - Click "Load unpacked"
   - Select this extension folder

3. **Test**:
   - Navigate to any pump.fun coin page (e.g., `https://pump.fun/coin/...`)
   - You should see a blue "Bridge to Base" button next to the Share button

### Firefox

Firefox uses a slightly different manifest format. For Firefox support, you may need to modify `manifest.json` to use `manifest_version: 2`.

## Usage

1. Go to any pump.fun coin page
2. Click the "Bridge to Base" button (blue button with Base logo)
3. You'll be taken to the Flaunch bridge with the token address pre-filled

## File Structure

```
pump-fun-base-bridge-extension/
├── manifest.json    # Extension configuration
├── content.js       # Main injection script
├── styles.css       # Button styling
├── icons/           # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## Development

The extension uses a content script that:
1. Monitors for pump.fun/coin/* pages
2. Extracts the token address from the URL
3. Injects the button into the page DOM
4. Handles SPA navigation (pump.fun is a React app)

## Customization

- **Button Color**: Edit the `background-color` in `styles.css` (currently Base blue: `#0052FF`)
- **Bridge URL**: Edit the URL template in `content.js`

