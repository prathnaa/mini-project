function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        window.location.href = "preferences.html";
    } else {
        document.getElementById("error").innerText = "Invalid login";
    }
}