document.getElementById("biodataForm").addEventListener("submit", function(e){

    e.preventDefault();
    let valid = true;

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    document.querySelectorAll(".error").forEach(e => e.innerHTML="");

    if(name === ""){
        document.getElementById("nameError").innerHTML="Name is required";
        valid = false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!email.match(emailPattern)){
        document.getElementById("emailError").innerHTML="Enter valid email";
        valid = false;
    }

    let phonePattern = /^01[0-9]{9}$/;
    if(!phone.match(phonePattern)){
        document.getElementById("phoneError").innerHTML="Enter valid 11 digit phone number";
        valid = false;
    }

    if(age < 18 || age === ""){
        document.getElementById("ageError").innerHTML="Age must be 18+";
        valid = false;
    }

    if(gender === ""){
        document.getElementById("genderError").innerHTML="Select gender";
        valid = false;
    }

    if(password.length < 6){
        document.getElementById("passwordError").innerHTML="Minimum 6 characters";
        valid = false;
    }
    else if(password !== confirmPassword){
        document.getElementById("passwordError").innerHTML="Passwords do not match";
        valid = false;
    }

    if(valid){
        alert("Profile Created Successfully ❤️");
    }
});

/* Photo Preview */
document.getElementById("photo").addEventListener("change", function(event){

    let reader = new FileReader();
    reader.onload = function(){
        document.getElementById("preview").src = reader.result;
    }
    reader.readAsDataURL(event.target.files[0]);
});