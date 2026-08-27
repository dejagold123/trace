import axios from 'axios';

const API_URL = 'http://localhost:3001';

// Message types
type Message = {
  action: string;
  [key: string]: unknown;
};

// Listen for messages from popup and content scripts
chrome.runtime.onMessage.addListener(
  (request: Message, sender: chrome.runtime.MessageSender, sendResponse) => {
    if (request.action === 'captureMemory') {
      handleCaptureMemory(request as any)
        .then(sendResponse)
        .catch((error) => sendResponse({ error: error.message }));
      return true; // Will respond asynchronously
    }

    if (request.action === 'getAuth') {
      chrome.storage.local.get(['token'], (result) => {
        sendResponse({ token: result.token });
      });
      return true;
    }

    if (request.action === 'setAuth') {
      chrome.storage.local.set({ token: request.token }, () => {
        sendResponse({ success: true });
      });
      return true;
    }
  }
);

// Context menu for capturing
chrome.contextMenus.create({
  id: 'trace-save',
  title: 'Remember this with TRACE',
  contexts: ['page', 'selection', 'link'],
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'trace-save' && tab?.id) {
    chrome.tabs.sendMessage(tab.id, {
      action: 'captureMemory',
    });
  }
});

async function handleCaptureMemory(request: {
  title: string;
  url: string;
  content: string;
  summary?: string;
}): Promise<unknown> {
  try {
    // Get token from storage
    const result = await chrome.storage.local.get(['token']);
    const token = result.token;

    if (!token) {
      throw new Error('Not authenticated');
    }

    // Send to backend
    const response = await axios.post(
      `${API_URL}/api/memories`,
      {
        title: request.title,
        url: request.url,
        content: request.content,
        source: 'extension',
        summary: request.summary,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return { success: true, data: response.data.data };
  } catch (error) {
    console.error('Failed to capture memory:', error);
    throw error;
  }
}
