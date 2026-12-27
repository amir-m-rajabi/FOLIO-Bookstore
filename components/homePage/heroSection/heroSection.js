export function renderHeroSection() {
  return `
    
    <!-- Future Three.js Scene -->
        <div class="hero__scene" aria-hidden="true">
          <!-- Three.js Canvas will be added here later -->
        </div>

        <!-- Hero Content -->
        <div class="container hero__container">
          <div class="hero__content">
            <span class="hero__eyebrow"> THE ONLINE BOOKSTORE </span>

            <h1 class="hero__title">
              Discover Your
              <span>Next Chapter</span>
            </h1>

            <p class="hero__description">
              A world of books awaits. Explore, read, and bring home your next
              favorite story.
            </p>

            <div class="hero__buttons">
              <a href="pages/shop/shop.html" class="button button--primary">
                Explore Books
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <!-- Future 3D Book Object -->
          <div class="hero__book" aria-hidden="true">
            <!-- 3D Book will be added here later -->
          </div>
        </div>

        <a href="#bookshelf" class="hero__scroll">
          <span class="hero__scroll-icon">↓</span>

          <span>Scroll to explore</span>
        </a>
    
    `;
}
