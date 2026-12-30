import { renderHeader } from "../../components/header/header.js"
import { renderFooter } from "../../components/footer/footer.js"
import { renderProductOverview } from "../../components/productPage/productOverviewSection/productOverviewSection.js"
import { renderCustomerReviews , initCustomerReviews } from "../../components/productPage/customerReviewsSection/customerReviewsSection.js"
import { products } from "../../data/products.js"
import { renderRelatedProducts , initRelatedProducts } from "../../components/productPage/relatedProductsSection/relatedProductsSection.js"

const headerRoot = document.querySelector(".header")
const footerRoot = document.querySelector(".footer")
const productOverviewRoot = document.querySelector(".product-overview-section")
const notFoundItem = document.querySelector(".not_found")
const customerReviewsRoot = document.querySelector(".customer-reviews-section")
const relatedProductsRoot = document.querySelector(".related-products-section")

headerRoot.innerHTML = renderHeader("../../", "product")
footerRoot.innerHTML = renderFooter("../../")

const urlParams = new URLSearchParams(window.location.search)
const productId = Number(urlParams.get("id"))

const selectedProduct = products.find(product => product.id === productId)

if (selectedProduct) {
    productOverviewRoot.innerHTML = renderProductOverview(selectedProduct)
    
    customerReviewsRoot.innerHTML = renderCustomerReviews(selectedProduct)
    initCustomerReviews(customerReviewsRoot, selectedProduct)
    relatedProductsRoot.innerHTML = renderRelatedProducts(selectedProduct)
    initRelatedProducts(relatedProductsRoot)

} else {
    notFoundItem.style.display = "block"
}