/* Reflect the local demo login state in the app sidebar. */
document.addEventListener("DOMContentLoaded",()=>{
  const guest=document.getElementById("auth-guest-area");
  const user=document.getElementById("auth-user-area");
  const name=document.getElementById("auth-user-name");
  const current=window.MCLAuth?.getSession();
  if(guest && user && current){guest.hidden=true;user.hidden=false;if(name)name.textContent=current.name;}
  document.getElementById("logout-button")?.addEventListener("click",()=>{
    window.MCLAuth?.logout();
    location.href="./login-v2.html?logout=1";
  });
});