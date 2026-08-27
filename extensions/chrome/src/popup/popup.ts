// Popup script

const saveBtn = document.getElementById('save-btn');
const noteBtn = document.getElementById('note-btn');
const authStatus = document.getElementById('auth-status');

// Check authentication
chrome.storage.local.get(['token'], (result) => {
  if (!result.token) {
    saveBtn.disabled = true;
    noteBtn.disabled = true;
    authStatus.innerHTML =
      '<p class="error">Please log in at <a href="http://localhost:3000/auth/login">TRACE</a></p>';
  } else {
    authStatus.innerHTML = '<p class="success">Logged in</p>';
  }
});

// Save button handler
saveBtn.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0].id) {
      chrome.tabs.sendMessage(
        tabs[0].id,
        { action: 'captureMemory' },
        (response) => {
          if (response?.success) {
            saveBtn.textContent = '✓ Saved!';
            saveBtn.disabled = true;
            setTimeout(() => {
              saveBtn.textContent = '✓ Save to Memory';
              saveBtn.disabled = false;
            }, 2000);
          } else {
            alert('Failed to save: ' + response?.error);
          }
        }
      );
    }
  });
});

// Note button handler (opens note modal)
noteBtn.addEventListener('click', () => {
  // TODO: Implement note modal
  console.log('Note button clicked');
});
