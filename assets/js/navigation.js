(() => {
    const welcome = document.getElementById("welcome");
    const giftSection = document.getElementById("giftSection");
    const letterSection = document.getElementById("letterSection");
    const envelope = document.getElementById("envelope");
    const gift = document.getElementById("gift");
    const openButton = document.getElementById("openButton");
    const readLetterButton = document.getElementById("readLetterButton");
    const backButton = document.getElementById("backButton");
    const homeButton = document.getElementById("homeButton");
    const scenes = [welcome, giftSection, letterSection];
    if (scenes.some(scene => !scene) || !envelope || !gift || !openButton || !readLetterButton || !homeButton) {
        console.error("Navidad: faltan elementos de navegación en index.html.");
        return;
    }
    let busy = false;
    let timer = 0;
    function showScene(target) {
        scenes.forEach(scene => scene.classList.toggle("hidden", scene !== target));
        homeButton.classList.toggle("visible", target !== welcome);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function transition(button, animation, target, duration) {
        if (busy) return;
        busy = true;
        button.disabled = true;
        animation.classList.add("opened");
        timer = window.setTimeout(() => {
            showScene(target);
            button.disabled = false;
            busy = false;
        }, duration);
    }
    function goHome() {
        window.clearTimeout(timer);
        busy = false;
        envelope.classList.remove("opened");
        gift.classList.remove("opened");
        openButton.disabled = false;
        readLetterButton.disabled = false;
        showScene(welcome);
    }
    openButton.addEventListener("click", () => transition(openButton, envelope, giftSection, 800));
    readLetterButton.addEventListener("click", () => transition(readLetterButton, gift, letterSection, 650));
    homeButton.addEventListener("click", goHome);
    if (backButton) backButton.addEventListener("click", goHome);
    showScene(welcome);
})();
