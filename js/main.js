import { renderHeader } from "../components/header/header.js"
import { renderHeroSection } from "../components/homePage/heroSection/heroSection.js"
import { renderGenresSection , initGenreCarousel } from "../components/homePage/genresSection/genresSection.js"

const headerRoot = document.querySelector('.header')
const heroRoot = document.querySelector('.hero')
const genresRoot = document.querySelector('.genres')

headerRoot.innerHTML = renderHeader()
heroRoot.innerHTML = renderHeroSection()
genresRoot.innerHTML = renderGenresSection()

initGenreCarousel();
