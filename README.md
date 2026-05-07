# Walmart Cookie Capture

Chrome extension to capture Walmart.com session cookies and push them to a private GitHub Gist.

## Features

- Captures all cookies from `.walmart.com` domain
- Stores cookies as JSON with timestamp and user agent
- Pushes to a private GitHub Gist (auto-updates existing gist)
- Optional backup push to webhook URL
- Simple popup UI for configuration and capture

## Installation

1. Clone this repository or download the files
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the `chrome-ext-walmart-cookies` directory

## Configuration

### GitHub Token

1. Create a GitHub Personal Access Token with `gist` scope:
   - Go to: GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens
   - Or: GitHub Settings → Developer settings → Personal access tokens (classic)
   - Generate new token with `gist` scope
   
2. Click the extension icon in Chrome
3. Enter your token in the "GitHub Personal Access Token" field
4. Click "Save Token"

### Webhook (Optional)

The extension will also POST cookies to a webhook URL as backup. This is pre-configured but can be changed in `config.js`.

## Usage

1. Navigate to any Walmart.com page
2. Log in if needed
3. Click the extension icon
4. Click "Capture Cookies"
5. Status will show number of cookies captured and timestamp

## Files

- `manifest.json` - Extension manifest (v3)
- `background.js` - Service worker for cookie capture and Gist API
- `popup.html` / `popup.js` - Extension popup UI
- `config.js` - Configuration defaults
- `icon.png` - Extension icon

## Security Notes

- The GitHub token is stored in Chrome's local storage (not synced)
- Gist is created as private by default
- Only captures cookies from `.walmart.com` domain
- Review the webhook URL before use

## API

The extension uses:
- `GET https://api.github.com/gists/{gist_id}` - To check existing gist
- `POST https://api.github.com/gists` - To create new gist
- `PATCH https://api.github.com/gists/{gist_id}` - To update existing gist
