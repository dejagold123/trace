// Options page script

const logoutBtn = document.getElementById('logout-btn');
const autoCaptureCheckbox = document.getElementById('auto-capture') as HTMLInputElement;
const statusDiv = document.getElementById('status');

// Load settings
chrome.storage.local.get(['autoCapture'], (result) => {
  autoCaptureCheckbox.checked = result.autoCapture || false;
});

// Save auto-capture setting
autoCaptureCheckbox.addEventListener('change', () => {
  chrome.storage.local.set({ autoCapture: autoCaptureCheckbox.checked }, () => {
    showStatus('Settings saved', 'success');
  });
});

// Logout handler
logoutBtn.addEventListener('click', () => {
  chrome.storage.local.remove(['token'], () => {
    showStatus('Logged out successfully', 'success');
    setTimeout(() => {
      chrome.tabs.create({ url: 'http://localhost:3000/auth/login' });
    }, 1000);
  });
});

function showStatus(message: string, type: 'success' | 'error') {
  statusDiv.textContent = message;
  statusDiv.className = `status-message ${type}`;
  setTimeout(() => {
    statusDiv.textContent = '';
    statusDiv.className = 'status-message';
  }, 3000);
}
