// reglement.js
(() => {
  const rules = document.getElementById("rules");
  const accept = document.getElementById("accept");
  const btn = document.getElementById("btnValidate");
  const hint = document.getElementById("hint");

  let hasScrolledToBottom = false;

  function checkScrollEnd() {
    const tolerance = 5; // px de marge
    if (rules.scrollTop + rules.clientHeight >= rules.scrollHeight - tolerance) {
      if (!hasScrolledToBottom) {
        hasScrolledToBottom = true;
        accept.disabled = false;
        hint.textContent = "Tu peux maintenant accepter le règlement.";
        hint.classList.remove("no");
        hint.classList.add("ok");
      }
    }
  }

  function refreshButton() {
    btn.disabled = !accept.checked;
  }

  rules.addEventListener("scroll", checkScrollEnd);
  accept.addEventListener("change", refreshButton);

  btn.addEventListener("click", () => {
  // Sauvegarde de l’acceptation
  localStorage.setItem("reglement_accepte", "true");

  // Redirection vers une autre page
  window.location.href = "/validation.html"; // ← change ici le nom de la page
});


  

  refreshButton();
})();
