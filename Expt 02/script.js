function validateForm() {

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let address = document.getElementById("address").value;

    let namePattern = /^[A-Za-z]+$/;
    let emailPattern = /^[a-zA-Z0-9._]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
    let mobilePattern = /^[0-9]{10}$/;

    // First Name validation
    if (!namePattern.test(fname) || fname.length < 6) {
        alert("First Name must contain alphabets and minimum 6 characters");
        return false;
    }

    // Password validation
    if (password.length < 6) {
        alert("Password must be at least 6 characters long");
        return false;
    }

    // Email validation
    if (!emailPattern.test(email)) {
        alert("Enter a valid Email ID");
        return false;
    }

    // Mobile number validation
    if (!mobilePattern.test(mobile)) {
        alert("Mobile number must contain exactly 10 digits");
        return false;
    }

    // Last Name validation
    if (lname === "") {
        alert("Last Name should not be empty");
        return false;
    }

    // Address validation
    if (address === "") {
        alert("Address should not be empty");
        return false;
    }

    alert("Registration Successful!");
    return true;
}
