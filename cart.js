document.addEventListener('DOMContentLoaded', function () {
    let cartCount = 0;
    const cartIcon = document.querySelector('.nav-cart');
    let cartBadge = document.createElement('span');
    cartBadge.className = 'cart-badge';
    cartBadge.style.cssText = `
        position: absolute;
        top: -8px;
        right: -8px;
        background: #ff5252;
        color: #fff;
        border-radius: 50%;
        padding: 2px 7px;
        font-size: 14px;
        font-weight: bold;
        z-index: 20;
        display: none;
    `;

    if (cartIcon) {
        cartIcon.style.position = 'relative';
        cartIcon.appendChild(cartBadge);
    }

    function updateCartBadge() {
        if (cartCount > 0) {
            cartBadge.textContent = cartCount;
            cartBadge.style.display = 'inline-block';
        } else {
            cartBadge.style.display = 'none';
        }
    }

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.dataset.added = "false";
        btn.addEventListener('click', function () {
            if (btn.dataset.added === "false") {
                cartCount++;
                btn.textContent = "Added to Cart";
                btn.classList.add('added');
                btn.dataset.added = "true";
            } else {
                cartCount--;
                btn.textContent = "Add To Cart";
                btn.classList.remove('added');
                btn.dataset.added = "false";
            }
            updateCartBadge();
        });
    });

    updateCartBadge();
});
