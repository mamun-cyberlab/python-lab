/* Show the authenticated local demo user and provide an explicit logout. */
document.addEventListener("DOMContentLoaded", () => {
  const current = window.MCLAuth?.getSession();
  if (!current) { location.replace("./login-v2.html"); return; }
  const name = document.getElementById("auth-user-name");
  if (name) name.textContent = current.name;
  document.getElementById("logout-button")?.addEventListener("click", () => {
    window.MCLAuth.logout();
    location.replace("./login-v2.html?logout=1");
  });
});
