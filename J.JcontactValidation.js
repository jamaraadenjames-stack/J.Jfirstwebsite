// contactValidation.js

function validateForm() {
    // Get values from the form fields
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let subject = document.getElementById('subject').value;
    let message = document.getElementById('message').value;

    // 1. Check if fields are empty
    if (name == "" || email == "" || subject == "" || message == "") {
        alert("All fields must be filled out. Please check your inputs.");
        return false; // Prevents form submission
        message.focus();        
    }

    // 2. Simple Email validation using a regular expression (regex)
    // This is a basic check to make sure the format is roughly correct
    const emailExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailExp.match(email)) {
        alert("Please enter a valid email address (e.g., name@domain.com).");
        message.focus();
        return false; // Prevents form submission
    }
    
    // 3. Simple message length check (optional requirement but good practice)
    if (message.length < 10) {
        alert("Please write a longer message (at least 10 characters).");
        message.focus();
        return false; // Prevents form submission
    }

    // If all checks pass, the function returns true, and the form submits normally
    alert("Form submitted successfully! (Note: This is just a simulation)");
    return true;
}
