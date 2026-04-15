
function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) {
        document.getElementById('error-message').textContent = 'Please enter both username and password.';
        return;
    }
const encodedCredentials = btoa(username + ':' + password);

fetch('https://learn.reboot01.com/api/auth/signin', {
    method: 'POST',
    headers: {
        'Authorization': 'Basic ' + encodedCredentials,
    }
})

.then(function(response) {
    if (!response.ok) {
        throw new Error('Login failed. Please check your credentials and try again.');
    }
    return response.text();
})

.then(function(token) {
    localStorage.setItem('token', token.replace(/"/g, ''));
    window.location.href = 'profile.html';
})

.catch(function(error) {
    document.getElementById('error-message').textContent = error.message;
});
};

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        handleLogin();
    }
});


