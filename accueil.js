(function initTelegram() {
  const tg = window.Telegram?.WebApp;
  if (!tg) {
    console.error("Telegram WebApp non détecté");
    return;
  }
  tg.ready();
  tg.expand();
  tg.onEvent('viewportChanged', () => tg.expand());
})();

document.addEventListener("DOMContentLoaded", async () => {
  const tg = window.Telegram?.WebApp;
  const loadingElem = document.querySelector('.loading');

  if (!tg) {
    console.error("Telegram WebApp non détecté");
    if (loadingElem) loadingElem.textContent = "Erreur : Telegram WebApp non détecté. Veuillez ouvrir depuis Telegram.";
    return;
  }

  const user = tg.initDataUnsafe?.user;
  if (!user || !user.username) {
    console.warn("Utilisateur non connecté ou sans username");
    if (tg.close) {
      tg.close();
    } else {
      if (loadingElem) loadingElem.textContent = "Merci de vous connecter via Telegram.";
      // Tu peux proposer un bouton vers ton bot, par exemple :
      // window.location.href = "https://t.me/Greenflight6bot";
    }
    return;
  }

  console.log("Utilisateur Telegram détecté :", user);

  const telegram_id = String(user.id);
  const telegram_username = user.username;

  localStorage.setItem("telegram_id", telegram_id);
  localStorage.setItem("telegram_username", telegram_username);

  const supabaseUrl = 'https://neqbueevgfbmadtnulzc.supabase.co';
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5lcWJ1ZWV2Z2ZibWFkdG51bHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc3MDEyNjEsImV4cCI6MjA3MzI3NzI2MX0.Laxx6HsuwFel2Wb0-UlV5jOQsxJCC80rCxRKm6xG_hc';
  const supabase = supabase.createClient(supabaseUrl, supabaseKey);

  async function createOrRedirectUser(initData) {
  try {
    if (loadingElem) loadingElem.textContent = "Connexion sécurisée...";

    const response = await fetch("https://<your-project>.functions.supabase.co/createOrGetUser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ initData })
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("Erreur :", result.error);
      loadingElem.textContent = "Erreur : " + result.error;
      return;
    }

    console.log("Utilisateur connecté :", result.user);

    localStorage.setItem("telegram_id", result.user.telegram_id);
    localStorage.setItem("telegram_username", result.user.telegram_username);

    window.location.href = "home.html";
  } catch (err) {
    console.error("Erreur inattendue :", err);
    loadingElem.textContent = "Erreur serveur. Veuillez réessayer.";
  }
}

