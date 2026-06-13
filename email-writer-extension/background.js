// Background service worker to handle API requests
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'generateEmail') {
        fetch('http://localhost:8080/api/email/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                emailContent: request.emailContent,
                tone: request.tone
            })
        })
        .then(async response => {
            console.log('API Response Status:', response.status, response.ok);
            const text = await response.text();
            console.log('API Response Body:', text);
            
            if (!response.ok) {
                throw new Error(`API returned status ${response.status}: ${text}`);
            }
            return text;
        })
        .then(generatedReply => {
            console.log('Generated reply received:', generatedReply);
            sendResponse({ success: true, reply: generatedReply });
        })
        .catch(error => {
            console.error('Background fetch error:', error);
            sendResponse({ success: false, error: error.message });
        });
        
        // Keep the message channel open until sendResponse is called
        return true;
    }
});
