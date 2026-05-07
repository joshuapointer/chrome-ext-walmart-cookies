// Configuration for Walmart Cookie Capture Extension

const CONFIG = {
  // GitHub Personal Access Token - Set this in the popup UI
  githubToken: '',

  // Gist ID (if you want to update an existing gist)
  // Leave empty to create a new gist each time
  gistId: '',

  // Gist filename
  gistFilename: 'walmart-cookies.json',

  // Webhook URL (optional backup push)
  webhookUrl: 'https://bundle-blank-employees-savannah.trycloudflare.com/hermes/webhook',

  // Cookie domain to capture
  cookieDomain: '.walmart.com'
};

// Save config to storage
async function saveConfig() {
  await chrome.storage.local.set({ config: CONFIG });
}

// Load config from storage
async function loadConfig() {
  const result = await chrome.storage.local.get('config');
  if (result.config) {
    Object.assign(CONFIG, result.config);
  }
  return CONFIG;
}
