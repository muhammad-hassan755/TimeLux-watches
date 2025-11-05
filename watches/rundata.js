// Your web app's Firebase configuration
var firebaseConfig = {
  apiKey: "AIzaSyBQs9FUbY4fZzbyQagYVHTLULq1E7DamSs",
  authDomain: "isha-electronics.firebaseapp.com",
  databaseURL: "https://isha-electronics-default-rtdb.firebaseio.com",
  projectId: "isha-electronics",
  storageBucket: "isha-electronics.firebasestorage.app",
  messagingSenderId: "751804947739",
  appId: "1:751804947739:web:fc5fb61f41dd10492207be"
};

// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
var db = firebase.database();


function rundata() {
  var name = document.getElementById("name");
  var email = document.getElementById("email");
  var phone = document.getElementById("subject");
  var city = document.getElementById("msg");



  var uid = Math.round(Math.random() * 514514515);

  var userObj = {
    user_id: uid,
    user_name: name.value,
    user_email: email.value,
    user_subject: subject.value,
    user_msg: msg.value,


  };
  name.value = "";
  email.value = "";
  subject.value = "";
  msg.value = "";


  



    firebase.database().ref("users").push(userObj)
        .then(() => {
            Swal.fire({
                icon: 'success',
                title: 'Your message has been saved...',
                text: `"${name}" we will conatct you in 24 hours!`,
                showConfirmButton: false,
                timer: 1800,
                background: '#ffffff',
                color: '#333',
            });
        })
        .catch((error) => {
            console.error("Error saving message:", error);
            Swal.fire({
                icon: 'error',
                title: 'Oops!',
                text: 'Something went wrong while saving your msg.',
                confirmButtonColor: '#d33'
            });
        });

    }



