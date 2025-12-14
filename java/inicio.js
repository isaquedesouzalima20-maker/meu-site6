document.querySelectorAll("[data-carousel]").forEach(shelf => {
    const track = shelf.querySelector(".shelf-track");
    const cards = track.querySelectorAll(".card");
    const left = shelf.querySelector(".arrow.left");
    const right = shelf.querySelector(".arrow.right");

    let index = 0;

    function update(dir) {
        const cardWidth = cards[0].clientWidth + 20; // 20 = gap
        const visiveis = Math.floor(shelf.clientWidth / cardWidth);
        const maxIndex = cards.length - visiveis;

        index += dir;

        if (index < 0) index = 0;
        if (index > maxIndex) index = maxIndex;

        track.style.transform = `translateX(${-index * cardWidth}px)`;
    }

    left.addEventListener("click", () => update(-1));
    right.addEventListener("click", () => update(1));
});
