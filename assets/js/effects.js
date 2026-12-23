(() => {
    document.querySelectorAll(".christmas-lights span").forEach((light, index) => {
        light.style.animationDelay = `${index * .22}s`;
        light.style.animationDuration = `${1.3 + index % 3 * .3}s`;
    });
})();
