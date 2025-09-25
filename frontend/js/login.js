document.getElementById('login-form').addEventListener('submit', async function (event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');

    emailError.textContent = '';
    passwordError.textContent = '';

    if (!email) {
        emailError.textContent = 'Email is required';
        return;
    }
    if (!password) {
        passwordError.textContent = 'Password is required';
        return;
    }

    try {
        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        if (res.ok) {
            localStorage.setItem("adminSession", JSON.stringify(data.data));
            window.location.href = "./admin_dashboard.html";
        } else {
            errorMessage.textContent = data.message;
        }
    } catch (err) {
        console.error("Login error:", err);
        errorMessage.textContent = "Something went wrong. Try again later.";
    }
});
