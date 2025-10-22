document.addEventListener('DOMContentLoaded', function () {
    const trendingProducts = [
        { selector: '.frame1', price: 1299, oldPrice: 2599 },
        { selector: '.frame2', price: 2499, oldPrice: 3999 },
        { selector: '.frame3', price: 3999, oldPrice: 5499 },
        { selector: '.frame4', price: 1799, oldPrice: 2999 }
    ];
    trendingProducts.forEach(product => {
        const frame = document.querySelector(product.selector);
        if (frame) {
            const discountPercent = Math.round(100 - (product.price / product.oldPrice) * 100);
            let priceRow = frame.querySelector('.price-row');
            if (!priceRow) {
                priceRow = document.createElement('div');
                priceRow.className = 'price-row';
                const h3 = frame.querySelector('h3');
                if (h3 && h3.nextSibling) {
                    frame.insertBefore(priceRow, h3.nextSibling);
                } else {
                    frame.appendChild(priceRow);
                }
            }
            priceRow.innerHTML = `
                <span class="price">₹${product.price.toLocaleString()}</span>
                <span class="old-price">₹${product.oldPrice.toLocaleString()}</span>
                <span class="discount">${discountPercent}% off</span>
            `;
        }
    });
});

