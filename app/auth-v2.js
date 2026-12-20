/* Mamun Cyber Lab: local-only demo authentication.
   This is a convenience gate, NOT production authentication or data protection. */
(() => {
  "use strict";
  const ACCOUNT_KEY = "mcl_demo_account_v2";
  const SESSION_KEY = "mcl_demo_session_v2";
  const ITERATIONS = 150000;
  const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
  const normalizeEmail = value => String(value || "").trim().toLowerCase();

  function toHex(bytes) {
    return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  }
  function fromHex(hex) {
    if (typeof hex !== "string" || !/^[0-9a-f]{32}$/i.test(hex)) {
      throw new Error("Stored account data is invalid. Please clear this demo account and sign up again.");
    }
    return new Uint8Array(hex.match(/.{2}/g).map(value => parseInt(value, 16)));
  }
  async function derive(password, saltHex) {
    if (!globalThis.crypto?.subtle) throw new Error("Password hashing is unavailable. Open this app on localhost or HTTPS.");
    const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt: fromHex(saltHex), iterations: ITERATIONS, hash: "SHA-256" }, material, 256
    );
    return toHex(new Uint8Array(bits));
  }
  function getAccount() {
    let account;
    try { account = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "null"); }
    catch { throw new Error("Saved demo account data is unreadable. Clear this browser's demo account and sign up again."); }
    if (account === null) return null;
    if (typeof account !== "object" || typeof account.name !== "string" || !account.name.trim() ||
        typeof account.email !== "string" || !account.email.trim() ||
        typeof account.salt !== "string" || !/^[0-9a-f]{32}$/i.test(account.salt) ||
        typeof account.hash !== "string" || !/^[0-9a-f]{64}$/i.test(account.hash)) {
      throw new Error("Saved demo account data is invalid. Clear this browser's demo account and sign up again.");
    }
    return account;
  }
  async function createAccount(name, email, password) {
    const safeName = String(name || "").trim();
    const safeEmail = normalizeEmail(email);
    if (!safeName || safeName.length > 60) throw new Error("Enter a name between 1 and 60 characters.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmail)) throw new Error("Enter a valid email address.");
    if (typeof password !== "string" || password.length < 10) throw new Error("Use at least 10 characters for your password.");
    if (getAccount()) throw new Error("An account already exists in this browser. Please log in.");
    if (!globalThis.crypto?.getRandomValues) throw new Error("Secure random generation is unavailable. Open this app on HTTPS.");
    const saltHex = toHex(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await derive(password, saltHex);
    try { localStorage.setItem(ACCOUNT_KEY, JSON.stringify({ name: safeName, email: safeEmail, salt: saltHex, hash })); }
    catch { throw new Error("This browser could not save the demo account. Check available site storage."); }
  }
  async function login(email, password) {
    const account = getAccount();
    if (!account || account.email !== normalizeEmail(email)) throw new Error("Account not found. Check your email or create an account.");
    const hash = await derive(String(password ?? ""), account.salt);
    if (hash !== account.hash) throw new Error("Incorrect password.");
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        name: account.name, email: account.email, createdAt: Date.now()
      }));
    } catch { throw new Error("This browser could not create a demo session. Check browser storage settings."); }
  }
  function getSession() {
    try {
      const session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
      const account = getAccount();
      if (!session || !account || typeof session.name !== "string" || !session.name.trim() ||
          typeof session.email !== "string" || !session.email.trim() ||
          !Number.isFinite(session.createdAt) || Date.now() - session.createdAt > SESSION_TTL_MS ||
          Date.now() < session.createdAt || session.email !== account.email || session.name !== account.name) {
        logout();
        return null;
      }
      return session;
    } catch { logout(); return null; }
  }
  function logout() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch { /* Best effort in this local demo. */ }
  }
  window.MCLAuth = { createAccount, login, getSession, logout };
})();
