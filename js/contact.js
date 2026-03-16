const form = document.querySelector("#contactForm");
const email = document.querySelector("#email");
const items = document.querySelectorAll(".item");

function checkEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const errorTxtEmail = document.querySelector(".error-txt.email")

    if(email.value.trim() === "") {
        email.classList.add("error");
        email.parentElement.classList.add("error");
        errorTxtEmail.innerText = "Email address can't be blank";
        return false;
    }

    if(!emailRegex.test(email.value.trim())) {
        email.classList.add("error");
        email.parentElement.classList.add("error");
        errorTxtEmail.innerText = "Please enter a valid email address";
        return false;
    }
    
    email.classList.remove("error");
    email.parentElement.classList.remove("error");
    return true;
    
    // if(!email.value.match(emailRegex)) {
    //     email.classList.add("error");
    //     email.parentElement.classList.add("error");

    //     if(email.value !== "") {
    //         errorTxtEmail.innerText = "Please enter a valid email address";
    //     } else {
    //         errorTxtEmail.innerText = "Email Address can't be blank";
    //     }
    // }
    // else {
    //     email.classList.remove("error");
    //     email.parentElement.classList.remove("error");
    // }
}

function checkInputs() {
    //const items = document.querySelectorAll(".item");
    let isValid = true;

    //for(const item of items) {
    items.forEach(item => {
        const field = item.parentElement;

       if(item.id === "subject") {
            field.classList.remove("error");
            return;
       }

       if(item.value.trim() === "") {
            field.classList.add("error");
            isValid = false;
       } else {
            field.classList.remove("error");
       }
    });

   if(!checkEmail()) isValid = false;

    return isValid;
}

// items.forEach(item => {
//     const field = item.parentElement;

//     item.addEventListener("keyup", () => {
//         if(item.value.trim() !== "") {
//             field.classList.remove("error");
//         } else {
//             if(item.id !== "subject") field.classList.add("error");
//         }

//         if(item.id === "email") checkEmail();
//     });
// });

form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const isValid = checkInputs();
    if(!isValid) {
        email.addEventListener("keyup", checkEmail, { once: true });
        return;
    }

    fetch("mail/contactMail.php", {
        method: 'POST',
        body: new FormData(form),
    })
    .then(res => res.text())
    .then(() => 
        Swal.fire({
            title: "Success!",
            text: "Message sent successfully!",
            icon: "success"
        })
    )
    .catch(err => alert("Error: " + err));
});

// form.addEventListener("submit", (e) => {
//     e.preventDefault();
//     checkInputs();
// })

// function sendEmail() {
//         Email.send({
//         Host : "smtp.elasticemail.com",
//         Username : "briandonnoe@gmail.com",
//         Password : "377F940A1166D812E6F041118565F3C07A27",
//         To : 'briandonnoe@gmail.com',
//         From : "briandonnoe@gmail.com",
//         Subject : "This is the subject",
//         Body : "And this is the body"
//     }).then(
//     message => alert(message)
//     );
// }

// form.addEventListener("submit", (e) => {
//     e.preventDefault();

//     sendEmail();
// })



// $(function() {

//     $("#contactForm input,#contactForm textarea").jqBootstrapValidation({
//         preventSubmit: true,
//         submitError: function($form, event, errors) {
//             // additional error messages or events
//         },
//         submitSuccess: function($form, event) {
//             event.preventDefault(); // prevent default submit behaviour
//             // get values from FORM
//             var name = $("input#name").val();
//             var email = $("input#email").val();
//             var subject = $("input#subject").val() || "";
//             var message = $("textarea#message").val();
//             var firstName = name; // For Success/Failure Message
//             // Check for white space in name for Success/Fail message
//             if (firstName.indexOf(' ') >= 0) {
//                 firstName = name.split(' ').slice(0, -1).join(' ');
//             }
//             $.ajax({
//                 url: "./mail/contact.php",
//                 type: "POST",
//                 data: {
//                     name: name,
//                     subject: subject,
//                     email: email,
//                     message: message
//                 },
//                 cache: false,
//                 success: function() {
//                     // Success message
//                     $('#success').html("<div class='alert alert-success'>");
//                     $('#success > .alert-success').html("<button type='button' class='close' data-dismiss='alert' aria-hidden='true'>&times;")
//                         .append("</button>");
//                     $('#success > .alert-success')
//                         .append("<strong>Your message has been sent. </strong>");
//                     $('#success > .alert-success')
//                         .append('</div>');

//                     //clear all fields
//                     $('#contactForm').trigger("reset");
//                 },
//                 error: function() {
//                     // Fail message
//                     $('#success').html("<div class='alert alert-danger'>");
//                     $('#success > .alert-danger').html("<button type='button' class='close' data-dismiss='alert' aria-hidden='true'>&times;")
//                         .append("</button>");
//                     $('#success > .alert-danger').append("<strong>Sorry " + firstName + ", it seems that my mail server is not responding. Please try again later!");
//                     $('#success > .alert-danger').append('</div>');
//                     //clear all fields
//                     $('#contactForm').trigger("reset");
//                 },
//             })
//         },
//         filter: function() {
//             return $(this).is(":visible");
//         },
//     });

//     $("a[data-toggle=\"tab\"]").click(function(e) {
//         e.preventDefault();
//         $(this).tab("show");
//     });
// });


// /*When clicking on Full hide fail/success boxes */
// $('#name').focus(function() {
//     $('#success').html('');
// });