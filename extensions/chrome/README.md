# TRACE Browser Extension

The official TRACE browser extension for capturing web content and managing your research.

## Installation

### Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the extension:
   ```bash
   npm run build
   ```

3. Load in Chrome:
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `dist` folder

### Production

Distribute through Chrome Web Store.

## Features

- **Quick capture** - Save pages with one click
- **Context menu** - Right-click to capture
- **Auto-capture** - Optional automatic saving
- **Offline support** - Queue captures when offline
- **Settings** - Manage extension preferences

## Privacy

All data is encrypted before transmission and stored securely on TRACE servers.
