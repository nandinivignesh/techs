const btn = document.getElementById("regBtn");
let status = "register";  // register → login → logout

btn.addEventListener("click", () => {
    const body = document.body;
    
    if (status === "register") {
        btn.textContent = "Login";
        body.style.background = "brown";
        status = "login";
    } 
    else if (status === "login") {
        btn.textContent = "Logout";
        body.style.background = "#5C4033"; // darker brown
        status = "logout";
    } 
    else {
        btn.textContent = "Register";
        body.style.background = "black";
        status = "register";
    }
});
