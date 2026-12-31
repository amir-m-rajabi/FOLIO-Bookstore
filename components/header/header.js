import { getCartCount } from "../../js/store/cart.js";
import { getWishlistCount } from "../../js/store/wishlist.js";
import { subscribe } from "../../js/store/store.js";

export function renderHeader(basePath , activePage) {
    return `
        <div class="container header__container">

            <!-- Logo -->
            <a href="${basePath}index.html" class="logo" aria-label="FOLIO Home">
                <img class='logo__icon' src="${basePath}assets/images/Logo.webp" alt="Logo">
                <span class="logo__text">OLIO</span>
            </a>


            <!-- Navigation -->
            <nav class="navigation" aria-label="Main navigation">

                <ul class="navigation__list">

                    <li class="navigation__item">
                        <a
                            href="${basePath}index.html"
                            class="navigation__link ${activePage === "home" ? "navigation__link--active" : ""}"
                        >
                            Home
                        </a>
                    </li>


                    <li class="navigation__item">
                        <a
                            href="${basePath}pages/shop/shop.html"
                            class="navigation__link ${activePage === "shop" ? "navigation__link--active" : ""}"
                        >
                            Shop
                        </a>
                    </li>


                    <!-- Categories -->
                    <li class="navigation__item navigation__item--mega">

                        <a
                            href="${basePath}pages/shop/shop.html"
                            class="navigation__link navigation__link--dropdown"
                        >
                            Categories

                            <span class="navigation__arrow"></span>
                        </a>


                        <!-- Mega Menu -->
                        <div class="mega-menu">

                            <div class="mega-menu__content">


                                <!-- Fiction -->
                                <div class="mega-menu__column">

                                    <h3 class="mega-menu__title">
                                        Fiction
                                    </h3>

                                    <ul class="mega-menu__list">

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=literary-fiction">
                                                Literary Fiction
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=mystery-thriller">
                                                Mystery & Thriller
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=fantasy">
                                                Fantasy
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=science-fiction">
                                                Science Fiction
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=romance">
                                                Romance
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=historical-fiction">
                                                Historical Fiction
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=horror">
                                                Horror
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=adventure">
                                                Adventure
                                            </a>
                                        </li>

                                    </ul>

                                </div>


                                <!-- Non-Fiction -->
                                <div class="mega-menu__column">

                                    <h3 class="mega-menu__title">
                                        Non-Fiction
                                    </h3>

                                    <ul class="mega-menu__list">

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=psychology">
                                                Psychology
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=self-help">
                                                Self-Help
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=philosophy">
                                                Philosophy
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=history">
                                                History
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=biography-memoir">
                                                Biography & Memoir
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=science">
                                                Science
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=business-economics">
                                                Business & Economics
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=politics-society">
                                                Politics & Society
                                            </a>
                                        </li>

                                    </ul>

                                </div>


                                <!-- Education -->
                                <div class="mega-menu__column">

                                    <h3 class="mega-menu__title">
                                        Education
                                    </h3>

                                    <ul class="mega-menu__list">

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=language-learning">
                                                Language Learning
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=computer-science">
                                                Computer Science
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=mathematics">
                                                Mathematics
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=academic-reference">
                                                Academic & Reference
                                            </a>
                                        </li>

                                    </ul>


                                    <h3 class="mega-menu__title mega-menu__title--secondary">
                                        Young Adult
                                    </h3>

                                    <ul class="mega-menu__list">

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=young-adult-fiction">
                                                Young Adult Fiction
                                            </a>
                                        </li>

                                    </ul>

                                </div>


                                <!-- Children's Books -->
                                <div class="mega-menu__column">

                                    <h3 class="mega-menu__title">
                                        Children's Books
                                    </h3>

                                    <ul class="mega-menu__list">

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=picture-books">
                                                Picture Books
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=childrens-fiction">
                                                Children's Fiction
                                            </a>
                                        </li>

                                        <li>
                                            <a href="${basePath}pages/shop/shop.html?genre=educational-books">
                                                Educational Books
                                            </a>
                                        </li>

                                    </ul>

                                </div>


                            </div>

                        </div>

                    </li>


                    <li class="navigation__item">
                        <a
                            href="${basePath}pages/shop/shop.html?sort=bestselling"
                            class="navigation__link"
                        >
                            Best Sellers
                        </a>
                    </li>


                    <li class="navigation__item">
                        <a
                            href="${basePath}pages/shop/shop.html?sort=newest"
                            class="navigation__link"
                        >
                            New Arrivals
                        </a>
                    </li>

                </ul>

            </nav>


            <!-- Search -->
            <form class="header__search" role="search">

                <button
                    type="submit"
                    class="search__button"
                    aria-label="Search books"
                >
                    <svg viewBox="0 0 24 24" fill="none">
                        <circle cx="11" cy="11" r="7"></circle>
                        <path d="m16 16 4 4"></path>
                    </svg>
                </button>

                <input
                    type="search"
                    class="search__input"
                    placeholder="Search books..."
                    aria-label="Search books"
                />

            </form>


            <!-- Header Actions -->
            <div class="header__actions">

                <!-- Wishlist -->
                <a href="${basePath}pages/wishlist/wishlistPage.html" class="header__action" aria-label="Wishlist">

                    <svg viewBox="0 0 24 24" fill="none">
                        <path
                            d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
                        />
                    </svg>

                    <span class="action__badge" id="wishlist-count">0</span>

                </a>


                <!-- Shopping Cart -->
                <a href="${basePath}pages/cart/cartPage.html" class="header__action" aria-label="Shopping cart">

                    <svg viewBox="0 0 24 24" fill="none">
                        <path
                            d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"
                        />
                        <circle cx="10" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                    </svg>

                    <span class="action__badge" id="cart-count">0</span>

                </a>

            </div>

        </div>
    `;
}

export function initHeader(root) {

    const cartCountElement = root.querySelector("#cart-count");
    const wishlistCountElement = root.querySelector("#wishlist-count");

    function updateHeaderCounts() {

        if (cartCountElement) {
            cartCountElement.textContent = getCartCount();
        }

        if (wishlistCountElement) {
            wishlistCountElement.textContent = getWishlistCount();
        }

    }

    // Set initial counts
    updateHeaderCounts();

    // Subscribe to store changes
    const unsubscribe = subscribe(() => {
        updateHeaderCounts();
    });

    return unsubscribe;
}