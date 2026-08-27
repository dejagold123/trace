// Content script for extracting page content

function extractPageContent() {
  const title = document.title;
  const url = window.location.href;

  // Extract main content
  const article = document.querySelector('article');
  const main = document.querySelector('main');
  const body = document.body;

  const contentElement = article || main || body;
  const content = contentElement?.innerText || '';

  // Try to find summary from meta description
  const metaDescription = document.querySelector(
    'meta[name="description"]"
  ) as HTMLMetaElement;
  const summary = metaDescription?.content || content.substring(0, 200);

  return {
    title,
    url,
    content,
    summary,
  };
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'captureMemory') {
    const pageContent = extractPageContent();

    // Send to background script
    chrome.runtime.sendMessage(
      {
        action: 'captureMemory',
        ...pageContent,
      },
      (response) => {
        if (response?.success) {
          // Show success notification
          console.log('Memory captured successfully');
          sendResponse({ success: true });
        } else {
          console.error('Failed to capture memory:', response?.error);
          sendResponse({ error: response?.error });
        }
      }
    );

    return true; // Will respond asynchronously
  }
});
