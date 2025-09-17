// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
    
function reminder(box) {
    var email = document.getElementById("email");
    var firstName = document.getElementById("firstName");
    var lastName = document.getElementById("lastName");
    var password = document.getElementById("pass");

    if (box == email) {
        alert("Don't Forget The @");
    } else if (box == firstName) {
        alert("First Name should match your name on your ID");
    } else if (box == lastName) {
        alert("Last Name should match your last name on your ID");
    } else if (box == pass) {
        alert("to Create a Strong Password it should be:\n8 Characters that are a combination of letters'T,J,h'\nnumbers'1,2,3' \nsymbols'#,@,!'");
    } else { 

    }
}

function requirement() {
    var email = document.getElementById("email").value;
    var firstName = document.getElementById("firstName").value;
    var lastName = document.getElementById("lastName").value;
    var password = document.getElementById("pass").value;
    var gender = document.querySelector('input[name="gen"]:checked');
    var exp = document.querySelectorAll ('input[type="checkbox"]:checked');

    if (email == "") {
        alert("fill in all inputs");
    }
    else if (firstName == "") {
        alert("fill in all inputs");
    }
    else if (lastName == "") {
        alert("fill in all inputs");
    }
    else if (password == "") {
        alert("fill in all inputs");
    }
    else if (!gender) {
        alert("Enter your gender")
    }
    else if (exp.length === 0) {
        alert("check 1 box")
    }
    else {
        document.getElementById("body1").style.backgroundColor = "#FFF5EE";
    }

    
}

