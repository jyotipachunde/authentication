const AUT_URL = "https://auth-git-main-iamrkjs-projects.vercel.app/";
const LOGIN_UR = `${AUT_URL}api/auth/login`;
const SIGN_UP_URL = `${AUT_URL}api/auth/register`;

const snackBar = (icon, msg) => {

    Swal.fire({
        title: msg,
        icon: icon,
        timer: 1500
    })
}

const loginf = document.getElementById('nav-tab');
const signupf = document.getElementById('nav-profile-tab');
const signupform = document.getElementById('Signupform');
const loginform = document.getElementById('loginform');
const semail = document.getElementById('semail');
const spassword = document.getElementById('spassword');
const suserrole = document.getElementById('suserrole');
const loader = document.getElementById('loader');
const password=document.getElementById('password');
const email=document.getElementById('email');

const make= async (api,methodname,msgbody) =>{

    loader.classList.remove("d-none");

    msgbody = msgbody ? JSON.stringify(msgbody) : null;

    try{

       let res = await fetch(api,{

        method : methodname,
        body : msgbody,
        headers : {
            "content-type" : "application/json"
        }
    });

       let data = await res.json();

       if(!res.ok){

          let err = data.error || data.message || res.statusText

          throw new Error(err);
       }

       return data;
    }
    finally{
    
        loader.classList.add("d-none");

    }
}



async function onsignup(e) {


    console.log("Signup form submitted");
    e.preventDefault();
    try {

        let signob = {

            email: semail.value,
            password: spassword.value,
            userRole: suserrole.value
        };


        let res = await make(SIGN_UP_URL, 'POST', signob);
        snackBar('success', `${res.message}, with token:${res.token}`);


    } catch (err) {
        // console.log("Error:",err.massage);
        snackBar('error', err.message||err.error||'Something went wrong');

    }
    finally {
        signupform.reset();
    }

}

const onlogin = async (eve) => {
    console.log("Login form submitted");
    eve.preventDefault();
    try {
        let loginob = {
            email: email.value,
            password: password.value
        };
        let res = await make(LOGIN_UR, 'POST', loginob);
        snackBar('success', `${res.message}, with token:${res.token}`);

          localStorage.setItem("token",res.token);
        localStorage.setItem("userRole",res.userRole);
        localStorage.setItem("isLogin",true);

        window.location.href = "dash.html"
    } catch (err) {
        snackBar('error', err.message || err.error || 'Something went wrong');
    }
    finally {
        loginform.reset();
    }
}






signupform.addEventListener('submit', onsignup);
loginform.addEventListener('submit', onlogin);
