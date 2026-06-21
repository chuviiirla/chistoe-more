// Cart Modal
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const modalClose = document.getElementById('modalClose');

cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    cartModal.classList.add('active');
});

modalClose.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// City Selector
const cityBtn = document.getElementById('cityBtn');
const cityDropdown = document.getElementById('cityDropdown');
const currentCity = document.getElementById('currentCity');
const cityOptions = document.querySelectorAll('.city-option');

cityBtn.addEventListener('click', (e) => {
    e.preventDefault();
    cityDropdown.classList.toggle('active');
    cityBtn.classList.toggle('active');
});

cityOptions.forEach(option => {
    option.addEventListener('click', (e) => {
        e.preventDefault();
        const city = option.getAttribute('data-city');
        currentCity.textContent = city;
        cityDropdown.classList.remove('active');
        cityBtn.classList.remove('active');
    });
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.city-selector')) {
        cityDropdown.classList.remove('active');
        cityBtn.classList.remove('active');
    }
});

// Catalog Show More
const showMoreBtn = document.getElementById('showMoreBtn');
const hiddenCards = document.querySelectorAll('.hidden-card');
let isExpanded = false;

showMoreBtn.addEventListener('click', () => {
    isExpanded = !isExpanded;
    
    hiddenCards.forEach(card => {
        if (isExpanded) {
            card.classList.add('show');
        } else {
            card.classList.remove('show');
        }
    });

    if (isExpanded) {
        showMoreBtn.innerHTML = `
            <svg class="btn-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C8 2 5 5 5 9C5 13 8 16 12 22C16 16 19 13 19 9C19 5 16 2 12 2Z" stroke="#FFFFFF" stroke-width="1.5"/>
                <path d="M7 12L12 7L17 12" stroke="#FFFFFF" stroke-width="1.5"/>
            </svg>
            Свернуть
        `;
    } else {
        showMoreBtn.innerHTML = `
            <svg class="btn-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C8 2 5 5 5 9C5 13 8 16 12 22C16 16 19 13 19 9C19 5 16 2 12 2Z" stroke="#FFFFFF" stroke-width="1.5"/>
                <path d="M7 12L12 17L17 12" stroke="#FFFFFF" stroke-width="1.5"/>
            </svg>
            Показать ещё
        `;
        
        // Scroll back to catalog
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }
});

// Smooth Scroll to Sections
const catalogBtn = document.getElementById('catalogBtn');
const hitBtn = document.getElementById('hitBtn');

catalogBtn.addEventListener('click', () => {
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
});

hitBtn.addEventListener('click', () => {
    document.getElementById('hit-sales').scrollIntoView({ behavior: 'smooth' });
});

// Add to Cart buttons
const addToCartBtns = document.querySelectorAll('.btn-small, .btn-large');
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        cartModal.classList.add('active');
    });
});