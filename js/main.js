import { renderHeader } from "../components/header/header.js"
import { renderHeroSection } from "../components/homePage/heroSection/heroSection.js"
import { renderGenresSection , initGenreCarousel } from "../components/homePage/genresSection/genresSection.js"
import { renderBookshelfSection , initBookshelfCarousel } from "../components/homePage/bookshelfSection/bookshelfSection.js"

const headerRoot = document.querySelector('.header')
const heroRoot = document.querySelector('.hero')
const genresRoot = document.querySelector('.genres')
const bookshelfRoot = document.querySelector('.bookshelf-section')

headerRoot.innerHTML = renderHeader()
heroRoot.innerHTML = renderHeroSection()
genresRoot.innerHTML = renderGenresSection()
bookshelfRoot.innerHTML = renderBookshelfSection()

initGenreCarousel();
initBookshelfCarousel();