import { quotes } from "../../../data/quotes.js";

let currentQuoteIndex = 0;

export function renderQuotesSection() {
    return `
        <div class="quotes__container">

            <div class="quotes__heading">
                <span class="quotes__heading-line"></span>
                <span class="quotes__eyebrow">WORDS WORTH REMEMBERING</span>
                <span class="quotes__heading-line"></span>
            </div>

            <div class="quotes__slider">

                <button class="quotes__arrow quotes__arrow--prev" aria-label="Previous quote">
                    <span>←</span>
                </button>

                <div class="quotes__content">

                    <blockquote class="quotes__text"></blockquote>

                    <div class="quotes__author">
                        <span class="quotes__author-name"></span>
                        <span class="quotes__book-name"></span>
                    </div>

                </div>

                <button class="quotes__arrow quotes__arrow--next" aria-label="Next quote">
                    <span>→</span>
                </button>

            </div>

            <div class="quotes__pagination"></div>

            <div class="quotes__decoration">

                <span class="quotes__decoration-line"></span>

                <div class="quotes__book-icon">
                    <svg viewBox="0 0 48 48" fill="none">
                        <path d="M24 13C18 8 9 9 5 11V36C11 33 18 33 24 38"
                            stroke="currentColor" stroke-width="1.5"
                            stroke-linecap="round" stroke-linejoin="round"/>

                        <path d="M24 13C30 8 39 9 43 11V36C37 33 30 33 24 38"
                            stroke="currentColor" stroke-width="1.5"
                            stroke-linecap="round" stroke-linejoin="round"/>

                        <path d="M24 13V38"
                            stroke="currentColor" stroke-width="1.5"/>

                        <path d="M10 17C14 16 18 17 20 19M10 23C14 22 18 23 20 25M28 19C32 17 36 16 39 17M28 25C32 23 36 22 39 23"
                            stroke="currentColor" stroke-width="1.2"
                            stroke-linecap="round"/>
                    </svg>
                </div>

                <span class="quotes__decoration-line"></span>

            </div>

        </div>
    `;
}


export function initQuotesSlider() {

    const section = document.querySelector('.quotes-section');

    if (!section || quotes.length === 0) return;

    // Prevent multiple initialization
    if (section.dataset.initialized === 'true') return;

    section.dataset.initialized = 'true';

    const quoteText = section.querySelector('.quotes__text');
    const authorName = section.querySelector('.quotes__author-name');
    const bookName = section.querySelector('.quotes__book-name');

    const prevBtn = section.querySelector('.quotes__arrow--prev');
    const nextBtn = section.querySelector('.quotes__arrow--next');

    const pagination = section.querySelector('.quotes__pagination');
    const content = section.querySelector('.quotes__content');

    if (
        !quoteText ||
        !authorName ||
        !bookName ||
        !prevBtn ||
        !nextBtn ||
        !pagination ||
        !content
    ) return;


    const AUTOPLAY_DELAY = 6000;
    const ANIMATION_DURATION = 450;

    let autoplayTimer = null;
    let animationTimer = null;
    let renderVersion = 0;


    // Fit Quote Text
      function fitQuoteText() {

        quoteText.style.fontSize = '';
        
        const styles = getComputedStyle(quoteText);
        
        const maxHeight = quoteText.clientHeight;
        const maxWidth = quoteText.clientWidth;
        
        const baseFontSize = parseFloat(styles.fontSize);
        
        let fontSize = baseFontSize;
        
        while (
            (
                quoteText.scrollHeight > maxHeight ||
                quoteText.scrollWidth > maxWidth
            ) &&
            fontSize > 24
        ) {
        
            fontSize -= 1;
        
            quoteText.style.fontSize = `${fontSize}px`;
        
        }
    }


    // Render Highlighted Text Safely
    function renderHighlightedText(quote) {

        quoteText.replaceChildren();

        const { text, highlight } = quote;

        if (!highlight) {
            quoteText.textContent = text;
            return;
        }

        const highlightIndex = text.indexOf(highlight);

        if (highlightIndex === -1) {
            quoteText.textContent = text;
            return;
        }

        const beforeHighlight = text.slice(0, highlightIndex);
        const afterHighlight = text.slice(
            highlightIndex + highlight.length
        );

        quoteText.append(
            document.createTextNode(beforeHighlight)
        );

        const highlightElement = document.createElement('span');

        highlightElement.textContent = highlight;

        quoteText.append(highlightElement);

        quoteText.append(
            document.createTextNode(afterHighlight)
        );

    }


    // Update Pagination
    function updatePagination() {

        const dots = pagination.querySelectorAll('.quotes__dot');

        dots.forEach((dot, index) => {

            dot.classList.toggle(
                'active',
                index === currentQuoteIndex
            );

        });

    }


    // Create Pagination
    function renderPagination() {

        const fragment = document.createDocumentFragment();

        quotes.forEach((quote, index) => {

            const dot = document.createElement('button');

            dot.className = 'quotes__dot';

            dot.setAttribute('aria-label', `Quote ${index + 1}`);

            dot.addEventListener('click', () => {

                if (currentQuoteIndex === index) {
                    restartAutoplay();
                    return;
                }

                currentQuoteIndex = index;

                renderQuote();

                restartAutoplay();

            });

            fragment.appendChild(dot);

        });

        pagination.replaceChildren(fragment);

        updatePagination();

    }


    // Render Active Quote
    function renderQuote() {

        const quote = quotes[currentQuoteIndex];

        // Cancel previous pending animation
        clearTimeout(animationTimer);

        // Each render gets a unique version
        const currentVersion = ++renderVersion;

        content.classList.add('is-changing');

        animationTimer = setTimeout(() => {

            // Ignore outdated animations
            if (currentVersion !== renderVersion) return;

            renderHighlightedText(quote);

            authorName.textContent = `— ${quote.author}`;

            bookName.textContent = quote.source || '';

            fitQuoteText();

            updatePagination();

            requestAnimationFrame(() => {

                if (currentVersion !== renderVersion) return;

                content.classList.remove('is-changing');

            });

        }, ANIMATION_DURATION);

    }


    // Next Quote
    function showNextQuote() {

        currentQuoteIndex =
            (currentQuoteIndex + 1) % quotes.length;

        renderQuote();

    }


    // Previous Quote
    function showPrevQuote() {

        currentQuoteIndex--;

        if (currentQuoteIndex < 0) {
            currentQuoteIndex = quotes.length - 1;
        }

        renderQuote();

    }


    // Autoplay
    function startAutoplay() {

      stopAutoplay();

      if (quotes.length < 2) return;

      autoplayTimer = setTimeout(() => {

          showNextQuote();

          startAutoplay();

      }, AUTOPLAY_DELAY);
  }


    function stopAutoplay() {

        clearTimeout(autoplayTimer);

        autoplayTimer = null;

    }


    function restartAutoplay() {

        stopAutoplay();

        startAutoplay();

    }


    // Next Button
    nextBtn.addEventListener('click', () => {

        showNextQuote();

        restartAutoplay();

    });


    // Previous Button
    prevBtn.addEventListener('click', () => {

        showPrevQuote();

        restartAutoplay();

    });

    // Initial Setup
    renderPagination();

    renderQuote();

    startAutoplay();

}