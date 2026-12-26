/* Login and signup page handlers for the local demo account. */
document.addEventListener("DOMContentLoaded", () => {
  const authText = {
    en: {welcome:"Welcome back",loginIntro:"Log in to open your Mamun Cyber Lab workspace.",email:"Email",password:"Password",login:"Login",newHere:"New here?",createAccount:"Create an account",warning:"Local demo only. This account is stored in this browser and is not a secure server account. Do not use a real or reused password.",back:"← Back to workspace",signupHeading:"Create your account",signupIntro:"Create a local demo account for this browser.",yourName:"Your name",passwordMin:"Password (minimum 10 characters)",confirmPassword:"Confirm password",alreadyRegistered:"Already registered?"},
    bn: {welcome:"আবার স্বাগতম",loginIntro:"আপনার Mamun Cyber Lab কর্মক্ষেত্র খুলতে লগ ইন করুন।",email:"ইমেইল",password:"পাসওয়ার্ড",login:"লগ ইন",newHere:"এখানে নতুন?",createAccount:"অ্যাকাউন্ট তৈরি করুন",warning:"শুধু স্থানীয় ডেমো। অ্যাকাউন্টটি এই ব্রাউজারে সংরক্ষিত থাকে; এটি নিরাপদ সার্ভার অ্যাকাউন্ট নয়। আসল বা অন্য কোথাও ব্যবহৃত পাসওয়ার্ড দেবেন না।",back:"← কর্মক্ষেত্রে ফিরে যান",signupHeading:"আপনার অ্যাকাউন্ট তৈরি করুন",signupIntro:"এই ব্রাউজারের জন্য একটি স্থানীয় ডেমো অ্যাকাউন্ট তৈরি করুন।",yourName:"আপনার নাম",passwordMin:"পাসওয়ার্ড (কমপক্ষে ১০ অক্ষর)",confirmPassword:"পাসওয়ার্ড নিশ্চিত করুন",alreadyRegistered:"আগে থেকেই নিবন্ধিত?"}
  };
  const messageTranslations = {
    "Enter a name between 1 and 60 characters.":"১ থেকে ৬০ অক্ষরের মধ্যে একটি নাম লিখুন.",
    "Use at least 10 characters for your password.":"পাসওয়ার্ড কমপক্ষে ১০ অক্ষরের হতে হবে.",
    "The passwords do not match.":"দুটি পাসওয়ার্ড মিলছে না.",
    "Creating your local demo account…":"আপনার স্থানীয় ডেমো অ্যাকাউন্ট তৈরি হচ্ছে…",
    "Account created. Opening login…":"অ্যাকাউন্ট তৈরি হয়েছে। লগ ইন পেজ খোলা হচ্ছে…",
    "Could not create the demo account.":"ডেমো অ্যাকাউন্ট তৈরি করা যায়নি.",
    "Account created. Please log in.":"অ্যাকাউন্ট তৈরি হয়েছে। অনুগ্রহ করে লগ ইন করুন.",
    "Checking local demo account…":"স্থানীয় ডেমো অ্যাকাউন্ট যাচাই হচ্ছে…",
    "Could not log in to the demo account.":"ডেমো অ্যাকাউন্টে লগ ইন করা যায়নি.",
    "Enter a valid email address.":"সঠিক ইমেইল ঠিকানা লিখুন।",
    "An account already exists in this browser. Please log in.":"এই ব্রাউজারে একটি অ্যাকাউন্ট আছে। অনুগ্রহ করে লগ ইন করুন।",
    "Account not found. Check your email or create an account.":"অ্যাকাউন্ট পাওয়া যায়নি। ইমেইল যাচাই করুন অথবা নতুন অ্যাকাউন্ট তৈরি করুন।",
    "Incorrect password.":"পাসওয়ার্ড সঠিক নয়।",
    "Password hashing is unavailable. Open this app on localhost or HTTPS.":"পাসওয়ার্ড যাচাইয়ের সুবিধা পাওয়া যাচ্ছে না। localhost অথবা HTTPS-এ অ্যাপটি খুলুন।",
    "Secure random generation is unavailable. Open this app on HTTPS.":"নিরাপদ random generation পাওয়া যাচ্ছে না। HTTPS-এ অ্যাপটি খুলুন।",
    "This browser could not save the demo account. Check available site storage.":"এই ব্রাউজারে ডেমো অ্যাকাউন্ট সংরক্ষণ করা যায়নি। ব্রাউজারের storage পরীক্ষা করুন।",
    "This browser could not create a demo session. Check browser storage settings.":"এই ব্রাউজারে demo session তৈরি করা যায়নি। storage settings পরীক্ষা করুন।"
  };
  let authLanguage = localStorage.getItem("mcl-language") === "bn" ? "bn" : "en";
  const applyAuthLanguage = (language) => {
    authLanguage = language === "bn" ? "bn" : "en";
    localStorage.setItem("mcl-language", authLanguage);
    document.documentElement.lang = authLanguage;
    document.querySelectorAll("[data-auth-i18n]").forEach((element) => {
      const translated = authText[authLanguage][element.dataset.authI18n];
      if (translated) element.textContent = translated;
    });
    const selector = document.getElementById("auth-language-select");
    if (selector) selector.value = authLanguage;
  };
  const languageSelect = document.getElementById("auth-language-select");
  if (languageSelect) {
    languageSelect.value = authLanguage;
    languageSelect.addEventListener("change", () => applyAuthLanguage(languageSelect.value));
  }
  applyAuthLanguage(authLanguage);
  const message = document.getElementById("auth-message");
  const show = (text, ok = false) => {
    if (!message) return;
    message.textContent = authLanguage === "bn" ? (messageTranslations[text] || text) : text;
    message.dataset.state = ok ? "success" : "error";
  };

  const signup = document.getElementById("signup-form");
  if (signup) signup.addEventListener("submit", async event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm-password").value;

    if (!name || name.length > 60) return show("Enter a name between 1 and 60 characters.");
    if (password.length<10) return show("Use at least 10 characters for your password.");
    if (password !== confirm) return show("The passwords do not match.");

    const button = signup.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    show("Creating your local demo account…", true);
    try {
      await MCLAuth.createAccount(name, email, password);
      show("Account created. Opening login…", true);
      setTimeout(() => { location.href = "./login-v2.html?created=1"; }, 500);
    } catch (error) {
      show(error instanceof Error ? error.message : "Could not create the demo account.");
    } finally {
      if (button) button.disabled = false;
    }
  });

  const login = document.getElementById("login-form");
  if (login) {
    if (new URLSearchParams(location.search).has("created")) show("Account created. Please log in.", true);
    login.addEventListener("submit", async event => {
      event.preventDefault();
      const button = login.querySelector('button[type="submit"]');
      if (button) button.disabled = true;
      show("Checking local demo account…", true);
      try {
        await MCLAuth.login(
          document.getElementById("email").value.trim(),
          document.getElementById("password").value
        );
        location.href = "./index.html";
      } catch (error) {
        show(error instanceof Error ? error.message : "Could not log in to the demo account.");
      } finally {
        if (button) button.disabled = false;
      }
    });
  }
});
