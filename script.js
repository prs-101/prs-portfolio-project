//let tog_btn = document.getElementById("toggle-theme");
//let edu_btn = document.getElementById("edu")

//tog_btn.addEventListener("click",function(){
  //edu_btn.innerHTML="big papa";
//});
let toggletheme_btn = document.getElementById("toggle-theme");
toggletheme_btn.addEventListener("click",function(){
  document.body.classList.toggle("dark-theme");
});

let adminlogin_btn = document.getElementById("admin-login");
function showAdminLogin(){
  adminlogin_btn.style.display = "block";
};

const db_url = "https://script.google.com/macros/s/AKfycbwRNLLQcB8EtQSw0YGGo4dOYTN4vfJusAPujP0ci4RqoCsOeGozoOVuFatiszgHpciHbA/exec"

let control_of_contactform = document.getElementById("contact-form");

control_of_contactform.addEventListener("submit",async function(event){
  event.preventDefault();
  let name = document.getElementById("name_input").value;
  let email = document.getElementById("email_input").value;
  let message = document.getElementById("msg_input").value;

  try {
    let response = await fetch (
      db_url,
      {
        method : "POST",
        headers:{
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          action:"save_message",
          name : name,
          email: email,
          msg : message
        })
      }
    );

let result = await response.json();

if(result.success){
  alert("Message Succesful");
}
else{
  alert("Message could not be sent");
}
  }
catch(error){
  console.error(error);
  alert("Something went wrong,please try again later");
}

});


let adminlogin_control = document.getElementById("admin-form");

let userresponses_btn = document.getElementById("user-responses");

adminlogin_btn.addEventListener("submit",async function(event){
  event.preventDefault();

  let username = document.getElementById("input_username").value;
  let password = document.getElementById("input_password").value;

  try{
    let response = await fetch (
      db_url,
      {
        method : "POST",
        headers:{
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          action:"login",
          username : username,
          password : password
        })
      }
    );

    let result = await response.json();

    if(result.success){
  alert("Access granted");

      adminlogin_btn.style.display = "none";
    
userresponses_btn.style.display = "block";

      get_messages();
      
      
}
else{
  alert("Access Denied");
}

  }

  catch(error){
    console.error(error);
    alert("something went wrong , while trying to login");
  }
});

//bringing back responses from db

async function get_messages(){
  try{
    let response = await fetch(
      db_url,
      {
        method : "GET",
      }
    );

    let result = await response.json();

    if (!result.success){
      alert("Could not fetch messages")
      return;
    }
    let control_of_userresponses_div = document.getElementById("user-messages");

    result.messages.forEach(
      responses => {
        let control_of_new_div = document.createElement('div');
        let name_paragraph = document.createElement('p');
        let email_paragraph = document.createElement('p');
        let message_paragraph = document.createElement('p');
        let date_paragraph = document.createElement('p');

        name_paragraph.textContent = "Name:" + responses.name;
        email_paragraph.textContent = "Email:" + responses.email;
        message_paragraph.textContent = "Message:" + responses.msg;
        date_paragraph.textContent = "Date:" + responses.date;

        let seprator = document.createElement('hr');

        control_of_new_div.appendChild(name_paragraph);
control_of_new_div.appendChild(email_paragraph);
        control_of_new_div.appendChild(message_paragraph);
        control_of_new_div.appendChild(date_paragraph);

        control_of_userresponses_div.appendChild(control_of_new_div);
      }
    )
    }
catch(error){
  console.error(error);
  alert("Something went wrong");
}

  }









