export function renderFooter(basePath){
    return `
    
    <div class="footer__container">
        <!-- Main Footer -->
        <div class="footer__main">
          <!-- Brand -->
          <div class="footer__brand">
            <a href="${basePath}index.html" class="footer__logo">
              <img src="${basePath}assets/icon/FaviconLogo.png" alt="" />
              <span>OLIO</span>
            </a>

            <p class="footer__description">
              More than a bookstore.<br />
              A reading destination.
            </p>

            <!-- Social Media -->
            <div class="footer__socials">
              <a href="https://github.com/amir-m-rajabi" target="_blank" class="footer__social-link" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.03 3.17 1.52.1-.73.39-1.23.7-1.51-2.48-.28-5.08-1.24-5.08-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.1-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.6 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.1 5.49.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                  />
                </svg>
              </a>

              <a href="#" class="footer__social-link" aria-label="Instagram">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="18"
                    cy="6"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>

              <a href="#" class="footer__social-link" aria-label="X">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.34L5.62 22H2.5l7.25-8.28L1.8 2h6.4l4.43 6.78L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.4L17.8 20Z"
                  />
                </svg>
              </a>

              <a href="#" class="footer__social-link" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"
                  />
                </svg>
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="footer__column">
            <h3 class="footer__title">Quick Links</h3>

            <ul class="footer__links">
              <li><a href="${basePath}index.html">Home</a></li>
              <li><a href="${basePath}pages/shop/shop.html">Shop</a></li>
              <li><a href="${basePath}pages/shop/shop.html">Categories</a></li>
              <li><a href="${basePath}pages/shop/shop.html?sort=bestselling">Best Sellers</a></li>
              <li><a href="${basePath}pages/shop/shop.html?sort=newest">New Arrivals</a></li>
            </ul>
          </div>

          <!-- Support -->
          <div class="footer__column">
            <h3 class="footer__title">Support</h3>

            <ul class="footer__links">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Help</a></li>
            </ul>
          </div>

          <!-- Newsletter -->
          <div class="footer__newsletter">
            <h3 class="footer__newsletter-title">Join Our Reading Club</h3>

            <p class="footer__newsletter-description">
              Get the latest books, articles and more.
            </p>

            <form class="footer__newsletter-form">
              <input type="email" placeholder="Your email address" required />

              <button type="submit" aria-label="Subscribe">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>

        <!-- Footer Bottom -->
        <div class="footer__bottom">
          <!-- Copyright -->
          <p class="footer__copyright">© 2026 FOLIO. All rights reserved.</p>

          <!-- Designer Credit -->
          <div class="footer__credit">
            <span>Designed & Developed with care by</span>

            <a
              href="https://github.com/amir-m-rajabi"
              target="_blank"
              rel="noopener noreferrer"
            >
              Amir-M-Rajabi
            </a>
          </div>

          <!-- Legal Links -->
          <div class="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <span>|</span>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    
    `
}