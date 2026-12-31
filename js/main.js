import { renderHeader , initHeader } from "../components/header/header.js"
import { renderHeroSection } from "../components/homePage/heroSection/heroSection.js"
import { renderGenresSection , initGenreCarousel } from "../components/homePage/genresSection/genresSection.js"
import { renderBookshelfSection, initBookshelfCarousel } from "../components/homePage/bookshelfSection/bookshelfSection.js";
import { initProductCards } from "../components/productCard/productCard.js";
import { renderBookOfTheMonthSection } from "../components/homePage/bookOfTheMonthSection/bookOfTheMonthSection.js"
import { renderJournalSection } from "../components/homePage/journalSection/journalSection.js"
import { renderQuotesSection , initQuotesSlider } from "../components/homePage/quotesSection/quotesSection.js"
import { renderFooter } from "../components/footer/footer.js"

const headerRoot = document.querySelector('.header')
const heroRoot = document.querySelector('.hero')
const genresRoot = document.querySelector('.genres')
const bookshelfRoot = document.querySelector('.bookshelf-section')
const bookMonthRoot = document.querySelector('.book-month-section')
const journalRoot = document.querySelector('.journal-section')
const quotesRoot = document.querySelector('.quotes-section')
const footerRoot = document.querySelector('.footer')

headerRoot.innerHTML = renderHeader("./","home")
initHeader(headerRoot);
heroRoot.innerHTML = renderHeroSection()
genresRoot.innerHTML = renderGenresSection()
bookshelfRoot.innerHTML = renderBookshelfSection()
bookMonthRoot.innerHTML = renderBookOfTheMonthSection()
journalRoot.innerHTML = renderJournalSection()
quotesRoot.innerHTML = renderQuotesSection()
footerRoot.innerHTML = renderFooter("./")

initGenreCarousel();
initBookshelfCarousel();
initQuotesSlider();

initProductCards(document);