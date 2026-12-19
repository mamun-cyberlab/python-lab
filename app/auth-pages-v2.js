/* Login and signup page handlers for the local demo account. */
document.addEventListener("DOMContentLoaded", () => {
  const message = document.getElementById("auth-message");
  const show = (text, ok=false) => { message.textContent=text; message.dataset.state=ok?"success":"error"; };
  const signup = document.getElementById("signup-form");
  if (signup) signup.addEventListener("submit", async event => {
    event.preventDefault();
    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const password=document.getElementById("password").value;
    const confirm=document.getElementById("confirm-password").value;
    if(password.length<10) return show("Use at least 10 characters for your password.");
    if(password!==confirm) return show("The passwords do not match.");
    const button=signup.querySelector('button[type="submit"]');
    button.disabled=true; show("Creating your local account…",true);
    try { await MCLAuth.createAccount(name,email,password); show("Account created. Opening login…",true); setTimeout(()=>location.href="./login-v2.html?created=1",500); }
    catch(error){show(error.message);}
    finally{button.disabled=false;}
  });
  const login=document.getElementById("login-form");
  if(login) {
    if(new URLSearchParams(location.search).has("created")) show("Account created. Please log in.",true);
    login.addEventListener("submit",async event=>{
      event.preventDefault();
      const button=login.querySelector('button[type="submit"]');
      button.disabled=true; show("Checking account…",true);
      try { await MCLAuth.login(document.getElementById("email").value.trim(),document.getElementById("password").value); location.href="./index.html"; }
      catch(error){show(error.message);}
      finally{button.disabled=false;}
    });
  }
});