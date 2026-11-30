// Backend URL: change here if the API moves
const API_URL = 'https://portfolio-zyds.onrender.com/api/contact';

const form = document.getElementById('contactForm');
const button = document.getElementById('sendBtn');
const status = document.getElementById('formStatus');

function setStatus(text, kind) {
    status.textContent = text;
    status.className = kind || '';
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        message: form.message.value.trim()
    };

    if (!data.name || !data.email || !data.message) {
        setStatus('Fill in your name, email and message.', 'error');
        return;
    }

    button.disabled = true;
    button.textContent = 'Sending...';
    setStatus('');

    // The free-tier server sleeps when idle; tell the user if the first request is slow
    const slowTimer = setTimeout(() => {
        setStatus('The server is waking up. This can take up to a minute.', '');
    }, 4000);

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();

        if (result.success) {
            setStatus('Message sent. Thanks, I will reply soon.', 'success');
            form.reset();
        } else {
            setStatus(result.message || 'Could not send the message. Try again.', 'error');
        }
    } catch (error) {
        console.error('Contact form error:', error);
        setStatus('Could not reach the server. Check your connection, or email me directly.', 'error');
    } finally {
        clearTimeout(slowTimer);
        button.disabled = false;
        button.textContent = 'Send message';
    }
});
