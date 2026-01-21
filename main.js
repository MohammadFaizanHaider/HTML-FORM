let form=document.getElementById("f1")

function validateEmail(email){
    let emailRegex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email)
}

function validatepassword(pass){
    let passRegex= /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passRegex.test(pass)
}

form.addEventListener("submit", function(element){
    let name=document.getElementById("s_name")
    let email=document.getElementById("s_email")
    let pass=document.getElementById("s_pass")
    let cpass=document.getElementById("s_cpass")

    element.preventDefault()

    let namevalue=name.value
    let emailvalue=email.value
    let passvalue=pass.value
    let cpassvalue=cpass.value

    if(namevalue==""){
        alert("Enter Name")
        name.style.border="2px solid red"
        return;
    }

    if(validateEmail(emailvalue)==false){
        alert("Incorrect email")
        email.style.border="2px solid red"
        return;
    }

    if(validatepassword(passvalue)==false){
        alert("Password Required")
        pass.style.border="2px solid red"
        return;
    }

    if(cpassvalue==""){
        alert("Confirm Password")
        cpass.style.border="2px solid red"
        return;
    }

    if(passvalue!=cpassvalue){
        alert("Incorrect Confirm Password")
        return;
    }

    alert("Form Submitted")
})