export function renderJournalSection() {
    return `

        <div class="journal__container">
          <!-- Section Header -->
          <div class="journal__header">
            <div class="journal__heading">
              <div class="journal__eyebrow">
                <span>FOLIO JOURNAL</span>
                <span class="journal__eyebrow-line"></span>
              </div>

              <h2 class="journal__title">
                Stories. Ideas.
                <span>Inspiration.</span>
              </h2>

              <p class="journal__description">
                Explore our latest articles and dive deeper into the world of
                books.
              </p>
            </div>

            <a href="journal.html" class="journal__view-all">
              View All Articles
              <span>→</span>
            </a>
          </div>

          <!-- Articles Grid -->
          <div class="journal__grid">
            <!-- Featured Article -->
            <article class="journal-card journal-card--featured">
              <img
                src="./assets/images/journal/featured-article.webp"
                alt="A reader enjoying a book in a classic library"
                class="journal-card__image"
              />

              <div class="journal-card__content">
                <span class="journal-card__category"> Behind the Story </span>

                <h3 class="journal-card__title">
                  The Making of
                  <br />
                  a Literary Classic
                </h3>

                <p class="journal-card__description">
                  Discover the journey behind one of the most beloved novels in
                  history.
                </p>

                <a href="#" class="journal-card__link">
                  Read Article
                  <span>→</span>
                </a>
              </div>
            </article>

            <!-- Secondary Articles -->
            <div class="journal__secondary">
              <!-- Article 2 -->
              <article class="journal-card journal-card--secondary">
                <img
                  src="./assets/images/journal/jane-austen.webp"
                  alt="Portrait of Jane Austen"
                  class="journal-card__image"
                />

                <div class="journal-card__content">
                  <span class="journal-card__category"> Meet the Author </span>

                  <h3 class="journal-card__title">
                    Jane Austen:
                    <br />
                    A Timeless Voice
                  </h3>

                  <a href="#" class="journal-card__link">
                    Read Article
                    <span>→</span>
                  </a>
                </div>
              </article>

              <!-- Article 3 -->
              <article class="journal-card journal-card--secondary">
                <img
                  src="./assets/images/journal/hidden-gems.webp"
                  alt="A beautiful old library filled with books"
                  class="journal-card__image"
                />

                <div class="journal-card__content">
                  <span class="journal-card__category">
                    Literary Discoveries
                  </span>

                  <h3 class="journal-card__title">
                    Hidden Gems
                    <br />
                    You'll Love
                  </h3>

                  <a href="#" class="journal-card__link">
                    Read Article
                    <span>→</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>
    
    
    `
}