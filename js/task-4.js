const form = document.querySelector(".login-form");
//const submitBtn = document.querySelector("button");


form.addEventListener("submit", subHandler);

function subHandler(event) {
    event.preventDefault();

    const inputs = event.target.elements;
    const email = inputs.email.value.trim();
    const password = inputs.password.value.trim();

    if (email === "" || password === "") {
        alert("All form fields must be filled in");
        return
    }
    
    const userData = {
        email: email,
        password: password
    }

    console.log(userData);
   
    event.target.reset();
   
};