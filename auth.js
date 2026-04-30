// OPEN LOGIN (no password restriction)
function login() {
    let username = document.getElementById("username").value.trim();

    // sirf username check
    if (!username) {
        document.getElementById("error").innerText = "❌ Enter username";
        return;
    }

    // user create
    let user = {
        name: username,
        balance: 5000,
        history: [],
        portfolio: []
    };

    localStorage.setItem("user", JSON.stringify(user));

    window.location.href = "index.html";
}