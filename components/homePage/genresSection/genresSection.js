import { genres } from "../../../data/genres.js"

function renderGenreCard(genre) {

    return `
        <a
            href="shop.html?genre=${genre.slug}"
            class="genre-card"
            style="--genre-image: url('../../../assets/images/genres/${genre.image}')"
        >

            <span class="genre-card__category">
                ${genre.category}
            </span>

            <div class="genre-card__info">

                <h3 class="genre-card__title">
                    ${genre.title}
                </h3>

                <span class="genre-card__arrow">↗</span>

            </div>

        </a>
    `;
}

export function renderGenresSection() {

    const genresHTML = genres
        .map(genre => renderGenreCard(genre))
        .join("");

    return `

        <div class="container">

            <div class="genres__header">

                <div class="genres__heading">

                    <span class="section__eyebrow">
                        EXPLORE OUR COLLECTION
                    </span>

                    <h2 class="section__title">
                        Explore by Genre
                    </h2>

                    <p class="section__description">
                        From timeless classics to modern discoveries,
                        find stories that speak to you.
                    </p>

                </div>

                <div class="genres__controls">

                    <button
                        class="genres__arrow genres__arrow--prev"
                        type="button"
                    >
                        &#8592;
                    </button>

                    <button
                        class="genres__arrow genres__arrow--next"
                        type="button"
                    >
                        &#8594;
                    </button>

                </div>

            </div>

            <div class="genres__carousel">

                <div class="genres__track">

                    ${genresHTML}

                </div>

            </div>

        </div>

    `;
}

export function initGenreCarousel() {

    const carousel = document.querySelector(".genres__carousel");
    const track = document.querySelector(".genres__track");

    const prevButton = document.querySelector(".genres__arrow--prev");
    const nextButton = document.querySelector(".genres__arrow--next");

    if (!carousel || !track || !prevButton || !nextButton) {
        return;
    }


    /* ================================
       INFINITE CAROUSEL SETUP
    ================================ */

    const originalCards = Array.from(track.children);

    const totalCards = originalCards.length;

    if (totalCards === 0) return;


    // Create duplicate cards

    const createClones = () => {

        const fragment = document.createDocumentFragment();

        originalCards.forEach(card => {

            const clone = card.cloneNode(true);

            fragment.appendChild(clone);

        });

        return fragment;

    };


    // Add clones before and after original cards

    track.prepend(createClones());

    track.append(createClones());


    /* ================================
       CALCULATE GROUP WIDTH
    ================================ */

    let groupWidth = 0;

    const setInitialPosition = () => {

        const firstCard = track.children[0];

        const firstOriginalCard = track.children[totalCards];

        groupWidth =
            firstOriginalCard.offsetLeft - firstCard.offsetLeft;

        track.style.scrollBehavior = "auto";

        track.scrollLeft = groupWidth;

        requestAnimationFrame(() => {

            track.style.scrollBehavior = "smooth";

        });

    };


    setInitialPosition();


    /* ================================
       INFINITE LOOP
    ================================ */

    const checkInfiniteLoop = () => {

        if (!groupWidth) return;


        if (track.scrollLeft <= groupWidth * 0.5) {

            track.style.scrollBehavior = "auto";

            track.scrollLeft += groupWidth;

        }

        else if (track.scrollLeft >= groupWidth * 1.5) {

            track.style.scrollBehavior = "auto";

            track.scrollLeft -= groupWidth;

        }

    };


    track.addEventListener("scroll", checkInfiniteLoop);


    /* ================================
       NAVIGATION BUTTONS
    ================================ */

    const getScrollAmount = () => {

        const card = track.querySelector(".genre-card");

        const cardWidth = card.getBoundingClientRect().width;

        const gap = parseFloat(getComputedStyle(track).gap) || 0;

        return cardWidth + gap;

    };


    nextButton.addEventListener("click", () => {

        track.scrollBy({

            left: getScrollAmount(),

            behavior: "smooth"

        });

    });


    prevButton.addEventListener("click", () => {

        track.scrollBy({

            left: -getScrollAmount(),

            behavior: "smooth"

        });

    });


    /* ================================
       DRAG WITH MOUSE
    ================================ */

    let isDragging = false;

    let startX = 0;

    let startScrollLeft = 0;

    let hasDragged = false;


    track.addEventListener("pointerdown", event => {

        if (event.pointerType !== "mouse" || event.button !== 0) {
            return;
        }

        isDragging = true;

        hasDragged = false;

        startX = event.clientX;

        startScrollLeft = track.scrollLeft;

        track.style.scrollBehavior = "auto";

        track.setPointerCapture(event.pointerId);

    });


    track.addEventListener("pointermove", event => {

        if (!isDragging) return;

        const distance = event.clientX - startX;

        if (Math.abs(distance) > 5) {

            hasDragged = true;

        }

        track.scrollLeft = startScrollLeft - distance;

    });


    const stopDragging = () => {

        if (!isDragging) return;

        isDragging = false;

        track.style.scrollBehavior = "smooth";

    };


    track.addEventListener("pointerup", stopDragging);

    track.addEventListener("pointercancel", stopDragging);

    track.addEventListener("lostpointercapture", stopDragging);


    // Prevent accidental link clicks after dragging

    track.addEventListener("click", event => {

        if (hasDragged) {

            event.preventDefault();

            event.stopPropagation();

            hasDragged = false;

        }

    }, true);


    /* ================================
       RESPONSIVE
    ================================ */

    window.addEventListener("resize", () => {

        setInitialPosition();

    });

}