// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

function reminder() {
    alert("Make sure it's right")
}

function requirement() {
    var email = document.getElementById("email").value;
    var firstName = document.getElementById("firstName").value;
    var lastName = document.getElementById("lastName").value;
    var password = document.getElementById("pass").value;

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
    else
    {
        document.getElementById("body1").style.backgroundColor = "#FFF5EE";
    }


}

