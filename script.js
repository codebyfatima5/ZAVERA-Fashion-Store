// 1. PRODUCT DATA
// ==========================================

const products = [

    // WOMEN COLLECTION

    {
        id: 1,
        name: "Soft Structured Trousers",
        category: "Women",
        price: 68,
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=85",
        description: "Elegant tailored trousers with a relaxed silhouette, designed for effortless everyday styling.",
        sizes: ["XS", "S", "M", "L", "XL"]
    },

    {
        id: 2,
        name: "Classic Linen Shirt",
        category: "Women",
        price: 55,
        tag: "New",
        image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=700&q=85",
        description: "A timeless linen shirt made for comfortable and versatile everyday outfits.",
        sizes: ["XS", "S", "M", "L", "XL"]
    },

    {
        id: 3,
        name: "Minimal Midi Dress",
        category: "Women",
        price: 89,
        tag: "Popular",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
        description: "A refined midi dress featuring a flattering shape and understated elegance.",
        sizes: ["XS", "S", "M", "L"]
    },

    {
        id: 4,
        name: "Everyday Knit Top",
        category: "Women",
        price: 42,
        tag: "",
        image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=700&q=85",
        description: "A versatile knit top that pairs beautifully with your wardrobe essentials.",
        sizes: ["XS", "S", "M", "L"]
    },

    {
        id: 5,
        name: "Modern Blazer",
        category: "Women",
        price: 115,
        tag: "Premium",
        image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=700&q=85",
        description: "A sophisticated blazer with clean tailoring and a modern silhouette.",
        sizes: ["XS", "S", "M", "L", "XL"]
    },

    {
        id: 6,
        name: "Elegant Pleated Skirt",
        category: "Women",
        price: 64,
        tag: "",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=700&q=85",
        description: "A beautifully flowing pleated skirt for effortless day-to-evening styling.",
        sizes: ["XS", "S", "M", "L"]
    },

    {
        id: 7,
        name: "Relaxed Co-Ord Set",
        category: "Women",
        price: 95,
        tag: "New",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85",
        description: "A coordinated outfit designed for a polished yet relaxed look.",
        sizes: ["S", "M", "L", "XL"]
    },


    // MEN COLLECTION

    {
        id: 8,
        name: "Essential Cotton Shirt",
        category: "Men",
        price: 58,
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=85",
        description: "A clean and comfortable cotton shirt for everyday sophistication.",
        sizes: ["S", "M", "L", "XL"]
    },

    {
        id: 9,
        name: "Classic Denim Jeans",
        category: "Men",
        price: 75,
        tag: "",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=85",
        description: "Versatile denim jeans with a modern fit and timeless appeal.",
        sizes: ["30", "32", "34", "36", "38"]
    },

    {
        id: 10,
        name: "Premium Casual Tee",
        category: "Men",
        price: 35,
        tag: "Popular",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85",
        description: "An everyday essential crafted for easy styling and comfort.",
        sizes: ["S", "M", "L", "XL"]
    },

    {
        id: 11,
        name: "Relaxed Fit Hoodie",
        category: "Men",
        price: 72,
        tag: "New",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85",
        description: "A relaxed hoodie with a comfortable fit and minimal design.",
        sizes: ["S", "M", "L", "XL"]
    },

    {
        id: 12,
        name: "Tailored Formal Pants",
        category: "Men",
        price: 82,
        tag: "",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=85",
        description: "Smart tailored pants for refined everyday and formal looks.",
        sizes: ["30", "32", "34", "36", "38"]
    },

    {
        id: 13,
        name: "Urban Bomber Jacket",
        category: "Men",
        price: 125,
        tag: "Premium",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85",
        description: "A modern bomber jacket that adds character to casual outfits.",
        sizes: ["S", "M", "L", "XL"]
    },

    {
        id: 14,
        name: "Everyday Polo Shirt",
        category: "Men",
        price: 48,
        tag: "",
        image: "https://astorion.com.au/cdn/shop/files/WhatsAppImage2025-07-22at12.19.33PM.jpg?v=1753344317&width=940",
        description: "A versatile polo shirt with a clean and timeless finish.",
        sizes: ["S", "M", "L", "XL"]
    },


    // ACCESSORIES COLLECTION

    {
        id: 15,
        name: "Minimal Leather Belt",
        category: "Accessories",
        price: 38,
        tag: "Bestseller",
        image: "https://www.fleetilya.com/cdn/shop/products/classic-belt-1-813201_5000x.jpg?v=1679405419",
        description: "A minimal leather belt that completes both casual and formal outfits.",
        sizes: ["S", "M", "L"]
    },

    {
        id: 16,
        name: "Structured Leather Bag",
        category: "Accessories",
        price: 145,
        tag: "Premium",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
        description: "A structured handbag with a refined design and timeless appeal.",
        sizes: ["One Size"]
    },

    {
        id: 17,
        name: "Classic Sunglasses",
        category: "Accessories",
        price: 52,
        tag: "",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",
        description: "Minimal sunglasses designed to add a finishing touch to your look.",
        sizes: ["One Size"]
    },

    {
        id: 18,
        name: "Minimalist Wrist Watch",
        category: "Accessories",
        price: 110,
        tag: "Popular",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=85",
        description: "A classic timepiece with a clean and understated design.",
        sizes: ["One Size"]
    },

    {
        id: 19,
        name: "Everyday Leather Wallet",
        category: "Accessories",
        price: 45,
        tag: "",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=85",
        description: "A compact and practical wallet for your everyday essentials.",
        sizes: ["One Size"]
    },

    {
        id: 20,
        name: "Elegant Gold Necklace",
        category: "Accessories",
        price: 59,
        tag: "New",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85",
        description: "A delicate necklace that adds subtle elegance to any outfit.",
        sizes: ["One Size"]
    },

    {
        id: 21,
        name: "Classic Everyday Tote",
        category: "Accessories",
        price: 78,
        tag: "",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=85",
        description: "A spacious everyday tote designed for style and practicality.",
        sizes: ["One Size"]
    }

];


// 2. GET HTML ELEMENTS
// ==========================================

const productContainer = document.getElementById("products");
const filterButtons = document.querySelectorAll("[data-filter]");
const categoryLinks = document.querySelectorAll("[data-category]");

const sortSelect = document.getElementById("sort");
const productCount = document.getElementById("count");
const emptyMessage = document.getElementById("empty");

const searchInput = document.getElementById("searchInput");
const searchPanel = document.getElementById("searchPanel");

const bagCount = document.getElementById("bagCount");
const drawerCount = document.getElementById("drawerCount");

const cartDrawer = document.getElementById("drawer");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartFooter = document.getElementById("cartFooter");

const subtotal = document.getElementById("subtotal");

const overlay = document.getElementById("overlay");

const quickView = document.getElementById("quick");
const quickContent = document.getElementById("quickContent");

const toast = document.getElementById("toast");


// 3. STORE STATE
// ==========================================

let selectedCategory = "All";
let searchTerm = "";

let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("zaveraCart")
    );

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            products.some(product => product.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0 &&
            typeof item.size === "string"
        );
    }
} catch (error) {
    cart = [];
}


// 4. FORMAT PRICE
// ==========================================

function formatPrice(price) {
    return "$" + Number(price).toFixed(2);
}


// 5. DISPLAY PRODUCTS
// ==========================================

function displayProducts() {

    let filteredProducts = [...products];

    // Category filter

    if (selectedCategory !== "All") {

        filteredProducts = filteredProducts.filter(product =>
            product.category === selectedCategory
        );

    }

    // Search filter

    if (searchTerm) {

        filteredProducts = filteredProducts.filter(product =>

            product.name.toLowerCase().includes(searchTerm) ||

            product.category.toLowerCase().includes(searchTerm)

        );

    }

    // Sorting

    const sortValue = sortSelect.value;

    if (sortValue === "low") {

        filteredProducts.sort((a, b) => a.price - b.price);

    } else if (sortValue === "high") {

        filteredProducts.sort((a, b) => b.price - a.price);

    } else if (sortValue === "name") {

        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    }

    // Product count

    productCount.textContent =
        `${filteredProducts.length} PIECES`;

    // Empty result

    emptyMessage.hidden = filteredProducts.length !== 0;

    // Generate product cards

    productContainer.innerHTML = filteredProducts.map(product => `

        <article class="product-card">

            <div class="product-image">

                ${product.tag ? `
                    <span class="product-tag">
                        ${product.tag}
                    </span>
                ` : ""}

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/600x800/f0ece5/333333?text=ZAVERA';"
                >

            </div>

            <div class="product-info">

                <p class="product-category">
                    ${product.category}
                </p>

                <h3 class="product-name">
                    ${product.name}
                </h3>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>

                <div class="product-actions">

                    <button
                        class="add-cart-btn"
                        data-add="${product.id}"
                    >
                        ADD TO BAG +
                    </button>

                    <button
                        class="quick-view-btn"
                        data-view="${product.id}"
                    >
                        QUICK VIEW
                    </button>

                </div>

            </div>

        </article>

    `).join("");

}


// 6. CATEGORY FILTERS
// ==========================================

function setCategory(category) {

    selectedCategory = category;

    filterButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.filter === category
        );

    });

    displayProducts();

    document.getElementById("shop").scrollIntoView({
        behavior: "smooth"
    });

}


// Filter buttons

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        setCategory(button.dataset.filter);

    });

});


// Header category links

categoryLinks.forEach(link => {

    link.addEventListener("click", () => {

        const category = link.dataset.category;

        if (category) {

            setCategory(category);

        }

        document.getElementById("nav").classList.remove("open");

    });

});


// 7. SEARCH PRODUCTS
// ==========================================

searchInput.addEventListener("input", event => {

    searchTerm = event.target.value.toLowerCase().trim();

    displayProducts();

});

document.getElementById("searchToggle").addEventListener("click", () => {

    searchPanel.classList.toggle("open");

    if (searchPanel.classList.contains("open")) {
        searchInput.focus();
    }

});

document.getElementById("closeSearch").addEventListener("click", () => {

    searchPanel.classList.remove("open");

    searchInput.value = "";

    searchTerm = "";

    displayProducts();

});


// 8. SORT PRODUCTS
// ==========================================

sortSelect.addEventListener("change", displayProducts);


// 9. RESET FILTERS
// ==========================================

document.getElementById("reset").addEventListener("click", () => {

    selectedCategory = "All";

    searchTerm = "";

    searchInput.value = "";

    sortSelect.value = "featured";

    filterButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.filter === "All"
        );

    });

    displayProducts();

});


// 10. TOAST NOTIFICATION
// ==========================================

let toastTimeout;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// 11. SAVE CART
// ==========================================

function saveCart() {

    localStorage.setItem(
        "zaveraCart",
        JSON.stringify(cart)
    );

}


// 12. ADD PRODUCT TO CART
// ==========================================

function addToCart(productId, selectedSize) {

    const product = products.find(item =>
        item.id === Number(productId)
    );

    if (!product) return;

    const size = selectedSize || product.sizes[0];

    const existingItem = cart.find(item =>
        item.id === product.id && item.size === size
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: product.id,

            quantity: 1,

            size: size

        });

    }

    saveCart();

    updateCart();

    showToast(product.name + " added to your bag!");

}


// 13. UPDATE CART
// ==========================================

function updateCart() {

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    bagCount.textContent = totalQuantity;

    drawerCount.textContent = `(${totalQuantity})`;

    let totalPrice = 0;

    cartItems.innerHTML = cart.map(item => {

        const product = products.find(product =>
            product.id === item.id
        );

        if (!product) return "";

        const itemTotal = product.price * item.quantity;

        totalPrice += itemTotal;

        return `

            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.onerror=null;this.src='https://placehold.co/200x250/f0ece5/333333?text=ZAVERA';"
                >

                <div>

                    <h4>${product.name}</h4>

                    <p>Size: ${item.size}</p>

                    <p>${formatPrice(product.price)}</p>

                    <div class="quantity-control">

                        <button data-quantity="${product.id}" data-size="${item.size}" data-change="-1">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button data-quantity="${product.id}" data-size="${item.size}" data-change="1">
                            +
                        </button>

                    </div>

                </div>

                <button
                    data-remove="${product.id}"
                    data-size="${item.size}"
                    aria-label="Remove ${product.name}"
                >
                    REMOVE
                </button>

            </div>

        `;

    }).join("");

    subtotal.textContent = formatPrice(totalPrice);

    cartEmpty.hidden = cart.length !== 0;

    cartFooter.hidden = cart.length === 0;

}


// 14. CART QUANTITY
// ==========================================

function changeQuantity(productId, size, change) {

    const item = cart.find(item =>
        item.id === Number(productId) &&
        item.size === size
    );

    if (!item) return;

    item.quantity += Number(change);

    if (item.quantity <= 0) {

        cart = cart.filter(cartItem =>
            !(cartItem.id === Number(productId) &&
            cartItem.size === size)
        );

    }

    saveCart();

    updateCart();

}


// 15. REMOVE CART ITEM
// ==========================================

function removeFromCart(productId, size) {

    cart = cart.filter(item =>
        !(item.id === Number(productId) && item.size === size)
    );

    saveCart();

    updateCart();

    showToast("Product removed from your bag.");

}


// 16. OPEN AND CLOSE CART
// ==========================================

function openCart() {

    cartDrawer.classList.add("open");

    overlay.classList.add("show");

    document.body.classList.add("no-scroll");

}

function closeCart() {

    cartDrawer.classList.remove("open");

    overlay.classList.remove("show");

    document.body.classList.remove("no-scroll");

}

document.getElementById("cartToggle").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

document.getElementById("continue").addEventListener("click", closeCart);

overlay.addEventListener("click", () => {

    closeCart();

    closeQuickView();

});


// 17. PRODUCT QUICK VIEW
// ==========================================

function openQuickView(productId) {

    const product = products.find(item =>
        item.id === Number(productId)
    );

    if (!product) return;

    quickContent.innerHTML = `

        <div class="quick-product">

            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.onerror=null;this.src='https://placehold.co/600x800/f0ece5/333333?text=ZAVERA';"
            >

            <div class="quick-details">

                <p class="product-category">
                    ${product.category}
                </p>

                <h2>${product.name}</h2>

                <h3>${formatPrice(product.price)}</h3>

                <p>${product.description}</p>

                <label for="productSize">
                    SELECT SIZE
                </label>

                <select id="productSize">

                    ${product.sizes.map(size => `
                        <option value="${size}">
                            ${size}
                        </option>
                    `).join("")}

                </select>

                <button
                    class="primary-btn"
                    id="quickAdd"
                    type="button"
                >
                    ADD TO BAG +
                </button>

            </div>

        </div>

    `;

    quickView.classList.add("show");

    document.body.classList.add("no-scroll");

    document.getElementById("quickAdd").addEventListener("click", () => {

        const selectedSize =
            document.getElementById("productSize").value;

        addToCart(product.id, selectedSize);

        closeQuickView();

    });

}


function closeQuickView() {

    quickView.classList.remove("show");

    document.body.classList.remove("no-scroll");

}

document.getElementById("closeQuick").addEventListener(
    "click",
    closeQuickView
);


// 18. PRODUCT BUTTON EVENTS
// ==========================================

productContainer.addEventListener("click", event => {

    const addButton = event.target.closest("[data-add]");

    const viewButton = event.target.closest("[data-view]");

    if (addButton) {

        addToCart(addButton.dataset.add);

    }

    if (viewButton) {

        openQuickView(viewButton.dataset.view);

    }

});


// 19. CART BUTTON EVENTS
// ==========================================

cartItems.addEventListener("click", event => {

    const removeButton = event.target.closest("[data-remove]");

    const quantityButton = event.target.closest("[data-quantity]");

    if (removeButton) {

        removeFromCart(
            removeButton.dataset.remove,
            removeButton.dataset.size
        );

    }

    if (quantityButton) {

        changeQuantity(
            quantityButton.dataset.quantity,
            quantityButton.dataset.size,
            quantityButton.dataset.change
        );

    }

});


// 20. MOBILE MENU
// ==========================================

document.getElementById("menuToggle").addEventListener("click", () => {

    document.getElementById("nav").classList.toggle("open");

});


// 21. NEWSLETTER
// ==========================================

document.getElementById("newsletter").addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const email = document.getElementById("email");

        const note = document.getElementById("newsletterNote");

        if (email.value.trim() === "") return;

        note.textContent =
            "Thank you for joining the ZAVÉRA community!";

        email.value = "";

        showToast("Thank you for subscribing!");

    }
);


// 22. CHECKOUT DEMO
// ==========================================

document.getElementById("checkout").addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Your shopping bag is empty.");

        return;

    }

    showToast(
        "Demo checkout: Payment integration is not connected yet."
    );

});


// 23. KEYBOARD SUPPORT
// ==========================================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeCart();

        closeQuickView();

        searchPanel.classList.remove("open");

        document.getElementById("nav").classList.remove("open");

    }

});


// 24. INITIALIZE STORE
// ==========================================

displayProducts();

updateCart();

console.log("ZAVÉRA Fashion Store Loaded Successfully!");

console.log("Total Products:", products.length);

console.log("Women:", products.filter(p => p.category === "Women").length);

console.log("Men:", products.filter(p => p.category === "Men").length);

console.log("Accessories:", products.filter(p => p.category === "Accessories").length);
