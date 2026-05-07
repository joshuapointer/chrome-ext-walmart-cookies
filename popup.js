// Popup JS for Walmart Cookie Capture Extension

document.addEventListener('DOMContentLoaded', () => {
  const captureBtn = document.getElementById('captureBtn');
  const saveTokenBtn = document.getElementById('saveToken');
  const githubTokenInput = document.getElementById('githubToken');
  const captureStatus = document.getElementById('captureStatus');
  const tokenStatus = document.getElementById('tokenStatus');
  const lastCaptureEl = document.getElementById('lastCapture');
  const gistIdEl = document.getElementById('gistId');

  // Load current status
  loadStatus();

  // Save token button
  saveTokenBtn.addEventListener('click', async () => {
    const token = githubTokenInput.value.trim();
    
    if (!token) {
      showStatus(tokenStatus, 'Please enter a token', 'error');
      return;
    }

    saveTokenBtn.disabled = true;
    saveTokenBtn.textContent = 'Saving...';

    try {
      const response = await chrome.runtime.sendMessage({
        action: 'setToken',
        token: token
      });

      if (response.success) {
        showStatus(tokenStatus, 'Token saved successfully!', 'success');
        githubTokenInput.value = '';
        loadStatus();
      }
    } catch (error) {
      showStatus(tokenStatus, 'Error: ' + error.message, 'error');
    } finally {
      saveTokenBtn.disabled = false;
      saveTokenBtn.textContent = 'Save Token';
    }
  });

  // Capture button
  captureBtn.addEventListener('click', async () => {
    captureBtn.disabled = true;
    captureBtn.textContent = 'Capturing...';
    captureStatus.className = 'status';
    captureStatus.textContent = '';

    try {
      const response = await chrome.runtime.sendMessage({
        action: 'captureCookies'
      });

      if (response.success) {
        showStatus(captureStatus, `Captured ${response.cookieCount} cookies at ${response.timestamp}`, 'success');
        lastCaptureEl.textContent = new Date(response.timestamp).toLocaleString();
        
        // Save last capture time
        const config = await chrome.storage.local.get('config');
        if (config.config) {
          config.config.lastCapture = response.timestamp;
          await chrome.storage.local.set({ config: config.config });
        }
        
        loadStatus();
      } else {
        showStatus(captureStatus, response.error || 'Unknown error', 'error');
      }
    } catch (error) {
      showStatus(captureStatus, 'Error: ' + error.message, 'error');
    } finally {
      captureBtn.disabled = false;
      captureBtn.textContent = 'Capture Cookies';
    }
  });

  async function loadStatus() {
    try {
      const response = await chrome.runtime.sendMessage({ action: 'getStatus' });
      
      tokenStatusEl.textContent = response.hasToken ? 'Yes ✓' : 'No ✗';
      lastCaptureEl.textContent = response.lastCapture 
        ? new Date(response.lastCapture).toLocaleString() 
        : 'Never';
      gistIdEl.textContent = response.gistId || '—';
    } catch (error) {
      console.error('Error loading status:', error);
    }
  }

  function showStatus(element, message, type) {
    element.textContent = message;
    element.className = `status ${type}`;
  }
});
