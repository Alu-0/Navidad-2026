(() => {
    const container = document.getElementById("snow-container");
    if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const symbols = ["❄", "❅", "❆", "✧", "·"];
    const maxFlakes = 55;
    function createFlake(initial = false) {
        if (container.childElementCount >= maxFlakes) return;
        const flake = document.createElement("span");
        const duration = 9 + Math.random() * 13;
        flake.className = "snowflake";
        flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        flake.style.left = `${Math.random() * 100}vw`;
        flake.style.fontSize = `${7 + Math.random() * 15}px`;
        flake.style.animationDuration = `${duration}s`;
        flake.style.setProperty("--drift", `${(Math.random() - .5) * 220}px`);
        flake.style.setProperty("--flake-opacity", `${.35 + Math.random() * .55}`);
        if (initial) flake.style.top = `${Math.random() * 100}vh`;
        container.appendChild(flake);
        window.setTimeout(() => flake.remove(), duration * 1000);
    }
    for (let index = 0; index < 32; index++) createFlake(true);
    window.setInterval(() => createFlake(), 350);
})();
