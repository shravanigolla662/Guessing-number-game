let inputElement=document.getElementById("inputElement");
let signInText=document.getElementById("signInText");

function signIn(){
  let inputValue=inputElement.value; 
  let verifyText="Hi "+inputValue +" , Verifying your account";
  signInText.textContent = verifyText;
}