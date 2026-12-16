export function renderQuotesSection(){
    return `
    
        <div class="quotes__container">
          <!-- Section Heading -->
          <div class="quotes__heading">
            <span class="quotes__heading-line"></span>

            <span class="quotes__eyebrow"> WORDS WORTH REMEMBERING </span>

            <span class="quotes__heading-line"></span>
          </div>

          <!-- Quote Slider -->
          <div class="quotes__slider">
            <button
              class="quotes__arrow quotes__arrow--prev"
              aria-label="Previous quote"
            >
              <span>←</span>
            </button>

            <div class="quotes__content">
              <blockquote class="quotes__text">
                “That's the thing about books.
                <br />
                They let you live
                <span>a thousand lives.</span>”
              </blockquote>

              <div class="quotes__author">
                <span class="quotes__author-name"> — George R.R. Martin </span>

                <span class="quotes__book-name"> A Game of Thrones </span>
              </div>
            </div>

            <button
              class="quotes__arrow quotes__arrow--next"
              aria-label="Next quote"
            >
              <span>→</span>
            </button>
          </div>

          <!-- Pagination -->
          <div class="quotes__pagination">
            <button class="quotes__dot active" aria-label="Quote 1"></button>
            <button class="quotes__dot" aria-label="Quote 2"></button>
            <button class="quotes__dot" aria-label="Quote 3"></button>
          </div>

          <!-- Bottom Decoration -->
          <div class="quotes__decoration">
            <span class="quotes__decoration-line"></span>

            <div class="quotes__book-icon">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 13C18 8 9 9 5 11V36C11 33 18 33 24 38"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <path
                  d="M24 13C30 8 39 9 43 11V36C37 33 30 33 24 38"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <path d="M24 13V38" stroke="currentColor" stroke-width="1.5" />

                <path
                  d="M10 17C14 16 18 17 20 19M10 23C14 22 18 23 20 25M28 19C32 17 36 16 39 17M28 25C32 23 36 22 39 23"
                  stroke="currentColor"
                  stroke-width="1.2"
                  stroke-linecap="round"
                />
              </svg>
            </div>

            <span class="quotes__decoration-line"></span>
          </div>
        </div>
    
    `
}