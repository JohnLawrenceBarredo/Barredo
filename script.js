document.addEventListener('DOMContentLoaded', function() {
    // Get references to elements
    const loginModal = document.getElementById('login-modal');
    const loginButton = document.getElementById('login-button');
    const loginError = document.getElementById('login-error');
    const portfolioContainer = document.getElementById('portfolio-container');
    const logoutLink = document.getElementById('logout-link');

    // Mock Authentication Function (Replace with your real authentication)
    function authenticate(username, password) {
        // Replace this with your actual authentication logic
        if (username === 'user' && password === 'password') {
            return true;
        } else {
            return false;
        }
    }

    // Login Button Click Listener
    loginButton.addEventListener('click', function() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (authenticate(username, password)) {
            // Successful Login
            loginModal.style.display = 'none'; // Hide login modal
            portfolioContainer.style.display = 'block'; // Show portfolio
            loginError.textContent = ''; // Clear any previous error messages
        } else {
            // Login Failed
            loginError.textContent = 'Invalid username or password.';
        }
    });

    // Logout Link Click Listener
    logoutLink.addEventListener('click', function(event) {
        event.preventDefault(); // Prevent the link from navigating
        portfolioContainer.style.display = 'none'; // Hide portfolio
        loginModal.style.display = 'block'; // Show login modal
    });
});