document.addEventListener("DOMContentLoaded", () => {

    const track = document.getElementById("track");
    const cards = document.querySelectorAll(".card");
    let index = 0;

    function move(dir) {
        const shelf = document.querySelector(".shelf");
        const cardWidth = cards[0].clientWidth + 20;
        const visiveis = Math.floor(shelf.clientWidth / cardWidth);
        const maxIndex = cards.length - visiveis;

        index += dir;

        if (index < 0) index = 0;
        if (index > maxIndex) index = maxIndex;

        track.style.transform = `translateX(${-index * cardWidth}px)`;
    }

    // deixa a função acessível ao HTML
    window.move = move;

    // autoplay ao passar o mouse
    document.querySelectorAll(".card video").forEach(video => {
        const card = video.parentElement;

        card.addEventListener("mouseenter", () => {
            video.play();
        });

        card.addEventListener("mouseleave", () => {
            video.pause();
            video.currentTime = 0;
        });
    });

});
document.querySelectorAll(".video-card").forEach(card => {
    const video = card.querySelector("video");
    const thumb = card.querySelector(".thumb");

    card.addEventListener("mouseenter", () => {
        thumb.style.opacity = "0";
        video.play();
    });

    card.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
        thumb.style.opacity = "1";
    });

    // clique = tela cheia
    card.addEventListener("click", () => {
        if (video.requestFullscreen) {
            video.requestFullscreen();
        }
    });
});
