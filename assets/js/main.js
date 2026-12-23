(() => {
    const required = ["welcome", "giftSection", "letterSection", "backgroundMusic", "musicButton", "homeButton"];
    const missing = required.filter(id => !document.getElementById(id));
    if (missing.length) console.error("Navidad: faltan elementos HTML:", missing.join(", "));
})();
