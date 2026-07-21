async function login() {

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    const response = await fetch("/api/auth/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            email,
            password
        })

    });

    const result = await response.text();

    alert(result);

    if(result === "Login Successful"){

        localStorage.setItem("email", email);

        window.location.href="dashboard.html";

    }

}