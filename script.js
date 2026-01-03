document.addEventListener('DOMContentLoaded', () => {

    // Global variable para sa cart items
    let cart = [];

    // 1. ADD TO CART FUNCTIONALITY
    const addButtons = document.querySelectorAll('.btn-add');
    
    addButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card') || e.target.parentElement;
            const productName = productCard.querySelector('h4')?.textContent || "Bites Garlic Spread";
            const priceText = productCard.querySelector('.fs-4')?.textContent.replace('$', '') || "0";
            const productPrice = parseFloat(priceText);

            const existingProduct = cart.find(item => item.name === productName);

            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                cart.push({
                    name: productName,
                    quantity: 1,
                    price: productPrice
                });
            }

            alert(`${productName} added to cart! `);
            updateCartDisplay();
        });
    });

    // 1.1 SHOW MODAL FUNCTIONALITY
    const cartBtn = document.querySelector('.cart-btn');
    if(cartBtn) {
        cartBtn.addEventListener('click', () => {
            const myModal = new bootstrap.Modal(document.getElementById('cartModal'));
            myModal.show();
        });
    }

    // NEW: FUNCTIONS PARA SA PLUS, MINUS, AT REMOVE
    // Ginawang global (window) para gumana sa onclick ng modal
    
    window.updateQuantity = (index, action) => {
        if (action === 'plus') {
            cart[index].quantity += 1;
        } else if (action === 'minus') {
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
            } else {
                cart.splice(index, 1);
            }
        }
        updateCartDisplay();
    };

    window.removeFromCart = (index) => {
        cart.splice(index, 1);
        updateCartDisplay();
    };

    // Function para i-update ang listahan sa loob ng modal
    function updateCartDisplay() {
        const cartList = document.getElementById('cart-items-list');
        if(cart.length === 0) {
            cartList.innerHTML = `
                <div class="text-center py-4">
                    <img src="pics/shopping-cart.png" style="width: 50px; opacity: 0.2; filter: grayscale(1);" alt="empty">
                    <p class="mt-2 text-muted">Your basket is empty. 🥖</p>
                </div>`;
        } else {
            cartList.innerHTML = ''; 
            cart.forEach((item, index) => {
                cartList.innerHTML += `
                    <div class="list-group-item d-flex justify-content-between align-items-center mb-3 shadow-sm rounded border-0 p-3" style="background: #fff9eb;">
                        <div class="d-flex align-items-center">
                            <button onclick="removeFromCart(${index})" class="remove-item-btn me-3" title="Remove">
                                &times;
                            </button>
                            <div>
                                <strong style="color: #5d4037; display: block; font-size: 1.1rem;">${item.name}</strong>
                                <div class="mt-2 d-flex align-items-center gap-2">
                                    <button onclick="updateQuantity(${index}, 'minus')" class="qty-btn">-</button>
                                    <span class="qty-value">${item.quantity}</span>
                                    <button onclick="updateQuantity(${index}, 'plus')" class="qty-btn">+</button>
                                </div>
                            </div>
                        </div>
                        <div class="text-end">
                            <div class="fw-bold fs-5" style="color: #8d6e63;">
                                $${(item.price * item.quantity).toFixed(2)}
                            </div>
                        </div>
                    </div>`;
            });
        }
    }

    // 2. SMOOTH SCROLLING
    const navLinks = document.querySelectorAll('.nav-links a, .nav-item a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.hash !== "") {
                e.preventDefault();
                const target = document.querySelector(this.hash);
                if(target) {
                    window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
                }
            }
        });
    });

    // 3. SLIDERS (Menu and Reviews)
    // Menu Slider
    const menuNext = document.querySelector('.next-btn');
    const menuPrev = document.querySelector('.prev-btn');
    const menuContainer = document.querySelector('#product-list');
    if(menuNext && menuPrev && menuContainer) {
        menuNext.addEventListener('click', () => menuContainer.scrollBy({ left: 350, behavior: 'smooth' }));
        menuPrev.addEventListener('click', () => menuContainer.scrollBy({ left: -350, behavior: 'smooth' }));
    }

    // Review Slider - UPDATED CODE ADDED HERE
    const reviewNext = document.querySelector('.next-review');
    const reviewPrev = document.querySelector('.prev-review');
    const reviewContainer = document.querySelector('#review-list');
    if(reviewNext && reviewPrev && reviewContainer) {
        reviewNext.addEventListener('click', () => {
            reviewContainer.scrollBy({ left: 400, behavior: 'smooth' });
        });
        reviewPrev.addEventListener('click', () => {
            reviewContainer.scrollBy({ left: -400, behavior: 'smooth' });
        });
    }

    // 4. CHAR COUNTER
    const messageArea = document.getElementById('messageArea');
    const charCounter = document.getElementById('charCounter');
    if(messageArea && charCounter) {
        messageArea.addEventListener('input', (e) => {
            const currentLength = e.target.value.length;
            charCounter.textContent = `${currentLength}/500 characters`;
            charCounter.style.color = currentLength >= 450 ? "red" : "inherit";
        });
    }

    // 5. NAV SCROLL
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = "rgba(0, 0, 0, 0.8)";
            header.style.backdropFilter = "blur(10px)";
        } else {
            header.style.background = "transparent";
            header.style.backdropFilter = "none";
        }

        // for the back to top button
    const backBtn = document.getElementById('backToTop');
    if (window.scrollY > 400) {
        backBtn.style.opacity = "1";
        backBtn.style.pointerEvents = "auto";
    } else {
        backBtn.style.opacity = "0";
        backBtn.style.pointerEvents = "none";
    }
    });

});