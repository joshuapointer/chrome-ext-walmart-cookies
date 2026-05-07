// Popup JS for Walmart Cookie Capture Extension

document.addEventListener('DOMContentLoaded', () => {
  const captureBtn = document.getElementById('captureBtn');
  const saveTokenBtn = document.getElementById('saveToken');
  const githubTokenInput = document.getElementById('githubToken');
  const captureStatus = document.getElementById('captureStatus');
  const tokenStatus = document.getElementById('tokenStatus');
  const lastCaptureEl = document.getElementById('lastCapture');
  const gistIdEl = document.getElementById('gistId');
  const webhookStatusEl = document.getElementById('webhookStatus');

  loadStatus();

  saveTokenBtn.addEventListener('click', async () => {
    const token = githubTokenInput.value.trim();
    saveTokenBtn.disabled = true;
    saveTokenBtn.textContent = 'Saving...';
    try {
      const resp = await chrome.runtime.sendMessage({ action: 'setConfig', config: { githubToken: token, gistFilename: 'walmart-cookies.json' } });
      if (resp.success) showStatus(tokenStatus, 'Token saved!', 'success');
    } catch (e) {
      showStatus(tokenStatus, e.message, 'error');
    } finally {
      saveTokenBtn.disabled = false;
      saveTokenBtn.textContent = 'Save Token';
    }
  });

  captureBtn.addEventListener('click', async () => {
    captureBtn.disabled = true;
    captureBtn.textContent = 'Capturing...';
    captureStatus.textContent = '';
    try {
      const resp = await chrome.runtime.sendMessage({ action: 'capture' });
      if (resp.success) {
        const parts = [];
        parts.push(`${resp.cookieCount} cookies`);
        if (resp.webhookOk) parts.push('webhook ✓');
        if (resp.gistOk) parts.push('gist ✓');
        showStatus(captureStatus, `Done: ${parts.join(', ')}`, 'success');
        lastCaptureEl.textContent = new Date(resp.payload.timestamp).toLocaleString();
      } else {
        showStatus(captureStatus, resp.error || 'Failed', 'error');
      }
    } catch (e) {
      showStatus(captureStatus, e.message, 'error');
    } finally {
      captureBtn.disabled = false;
      captureBtn.textContent = 'Capture Cookies';
    }
  });

  async function loadStatus() {
    try {
      const resp = await chrome.runtime.sendMessage({ action: 'getStatus' });
      tokenStatus.textContent = resp.hasGithubToken ? 'GitHub: ✓' : 'GitHub: ✗ (optional)';
      gistIdEl.textContent = resp.gistId || '—';
      webhookStatusEl.textContent = 'Webhook: configured ✓';
    } catch (e) {
      console.error(e);
    }
  }

  function showStatus(el, msg, type) {
    el.textContent = msg;
    el.className = 'status ' + type;
  }
});
