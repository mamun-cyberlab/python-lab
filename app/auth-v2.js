/* Mamun Cyber Lab: local-only demo authentication.
   Not suitable for production or sensitive accounts. */
(() => {
  const ACCOUNT_KEY = "mcl_demo_account_v2";
  const SESSION_KEY = "mcl_demo_session_v2";
  const iterations = 150000;

  function toHex(bytes) {
    return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
  }
  function fromHex(hex) {
    if (!/^(?:[0-9a-f]{2})+$/i.test(hex)) throw new Error("Invalid stored password data.");
    return new Uint8Array(hex.match(/.{2}/g).map(v => parseInt(v, 16)));
  }
  async function derive(password, saltHex) {
    if (!crypto.subtle) throw new Error("Password security API unavailable. Open this app on localhost or HTTPS.");
    const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({name:"PBKDF2",salt:fromHex(saltHex),iterations,hash:"SHA-256"},material,256);
    return toHex(new Uint8Array(bits));
  }
  function getAccount() {
    try { return JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "null"); }
    catch { return null; }
  }
  async function createAccount(name,email,password) {
    if (getAccount()) throw new Error("An account already exists in this browser. Please log in.");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const saltHex = toHex(salt);
    const hash = await derive(password,saltHex);
    localStorage.setItem(ACCOUNT_KEY,JSON.stringify({name,email:email.toLowerCase(),salt:saltHex,hash}));
  }
  async function login(email,password) {
    const account=getAccount();
    if (!account || account.email !== email.toLowerCase()) throw new Error("Account not found. Check your email or create an account.");
    const hash=await derive(password,account.salt);
    if (hash !== account.hash) throw new Error("Incorrect password.");
    sessionStorage.setItem(SESSION_KEY,JSON.stringify({name:account.name,email:account.email}));
  }
  function getSession() {
    try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"); }
    catch { return null; }
  }
  function logout() { sessionStorage.removeItem(SESSION_KEY); }
  window.MCLAuth = {createAccount,login,getSession,logout};
})();