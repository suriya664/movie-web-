/* ============================================
   REELFLIX - Dashboard JavaScript Functions
   ============================================ */

// ===== DASHBOARD STATE =====
let currentTab = 'read';
let allReviews = [];

// ===== INITIALIZE DASHBOARD =====
document.addEventListener('DOMContentLoaded', () => {
    // Load reviews from localStorage or use default data
    loadReviews();
    
    // Initialize dashboard
    initDashboard();
    
    // Setup form handlers
    setupFormHandlers();
    
    // Setup search and filters
    setupFilters();
});

// ===== LOAD REVIEWS =====
function loadReviews() {
    // Try to load from localStorage first
    const savedReviews = localStorage.getItem('reelflixReviews');
    if (savedReviews) {
        allReviews = JSON.parse(savedReviews);
        // Sync with reviewsData if it exists
        if (typeof reviewsData !== 'undefined') {
            // Merge saved reviews with default reviewsData
            const mergedReviews = [...reviewsData];
            allReviews.forEach(savedReview => {
                const exists = mergedReviews.find(r => r.id === savedReview.id);
                if (!exists) {
                    mergedReviews.push(savedReview);
                }
            });
            allReviews = mergedReviews;
            saveReviews();
        }
    } else {
        // Use default reviewsData from script.js
        if (typeof reviewsData !== 'undefined') {
            allReviews = [...reviewsData];
            saveReviews();
        } else {
            allReviews = [];
        }
    }
}

// ===== SAVE REVIEWS =====
function saveReviews() {
    localStorage.setItem('reelflixReviews', JSON.stringify(allReviews));
}

// ===== INITIALIZE DASHBOARD =====
function initDashboard() {
    // Show read tab by default
    switchTab('read');
    
    // Show/hide series fields based on type selection
    const reviewType = document.getElementById('reviewType');
    if (reviewType) {
        reviewType.addEventListener('change', (e) => {
            const seriesFields = document.getElementById('seriesFields');
            if (seriesFields) {
                seriesFields.style.display = e.target.value === 'series' ? 'block' : 'none';
            }
        });
    }
}

// ===== SWITCH TAB =====
function switchTab(tab) {
    currentTab = tab;
    
    // Update tab buttons
    const tabs = document.querySelectorAll('.dashboard-tab');
    tabs.forEach((btn, index) => {
        btn.classList.remove('active');
        if ((tab === 'read' && index === 0) || (tab === 'create' && index === 1)) {
            btn.classList.add('active');
        }
    });
    
    // Update tab content
    document.querySelectorAll('.dashboard-tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    if (tab === 'read') {
        document.getElementById('readTab').classList.add('active');
        renderReviews();
    } else if (tab === 'create') {
        document.getElementById('createTab').classList.add('active');
    }
}

// ===== RENDER REVIEWS =====
function renderReviews() {
    const container = document.getElementById('dashboardReviewsGrid');
    if (!container) return;
    
    // Get filters
    const searchTerm = document.getElementById('dashboardSearch')?.value.toLowerCase() || '';
    const typeFilter = document.getElementById('dashboardTypeFilter')?.value || 'all';
    const sortBy = document.getElementById('dashboardSort')?.value || 'newest';
    
    // Filter reviews
    let filtered = allReviews.filter(review => {
        // Search filter
        if (searchTerm && !review.title.toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        // Type filter
        if (typeFilter !== 'all' && review.type !== typeFilter) {
            return false;
        }
        
        return true;
    });
    
    // Sort reviews
    filtered = sortReviews(filtered, sortBy);
    
    // Update stats
    updateStats();
    
    // Render cards
    if (filtered.length === 0) {
        container.innerHTML = '<div class="no-reviews"><p>No reviews found. Create your first review!</p></div>';
    } else {
        container.innerHTML = filtered.map(review => renderReviewCard(review)).join('');
    }
}

// ===== SORT REVIEWS =====
function sortReviews(reviews, sortBy) {
    const sorted = [...reviews];
    
    switch (sortBy) {
        case 'newest':
            return sorted.sort((a, b) => b.year - a.year || b.id - a.id);
        case 'oldest':
            return sorted.sort((a, b) => a.year - b.year || a.id - b.id);
        case 'rating-high':
            return sorted.sort((a, b) => b.rating - a.rating);
        case 'rating-low':
            return sorted.sort((a, b) => a.rating - b.rating);
        case 'title':
            return sorted.sort((a, b) => a.title.localeCompare(b.title));
        default:
            return sorted;
    }
}

// ===== UPDATE STATS =====
function updateStats() {
    const total = allReviews.length;
    const movies = allReviews.filter(r => r.type === 'movie').length;
    const series = allReviews.filter(r => r.type === 'series').length;
    
    const totalEl = document.getElementById('totalReviews');
    const moviesEl = document.getElementById('totalMovies');
    const seriesEl = document.getElementById('totalSeries');
    
    if (totalEl) totalEl.textContent = total;
    if (moviesEl) moviesEl.textContent = movies;
    if (seriesEl) seriesEl.textContent = series;
}

// ===== RENDER REVIEW CARD =====
function renderReviewCard(review) {
    const ratingClass = getRatingClass(review.rating);
    const hasPoster = review.poster && review.poster.trim() !== '';
    const imageStyle = hasPoster 
        ? `background-image: url('${review.poster}'); background-size: cover; background-position: center;`
        : '';
    const fallbackStyle = !hasPoster ? 'display: flex; align-items: center; justify-content: center; color: white; font-size: 1.5rem; font-weight: 700; text-align: center; padding: 1rem;' : '';
    const fallbackContent = !hasPoster ? review.title : '';
    
    return `
        <div class="review-card" data-id="${review.id}" onclick="viewReview(${review.id})">
            <div class="review-card-image" style="${imageStyle} ${fallbackStyle}">
                ${fallbackContent}
            </div>
            <div class="review-card-overlay">
                <button class="btn-view-review">View Review</button>
            </div>
            <div class="review-card-content">
                <h3 class="review-card-title">${review.title}</h3>
                <div class="review-card-meta">
                    <span>${review.year}</span>
                    <span class="rating-badge ${ratingClass}">${review.rating}/10</span>
                </div>
                <p class="review-card-verdict">${review.verdict}</p>
            </div>
        </div>
    `;
}

// ===== SETUP FORM HANDLERS =====
function setupFormHandlers() {
    const form = document.getElementById('createReviewForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        createReview();
    });
}

// ===== CREATE REVIEW =====
function createReview() {
    // Get form values
    const title = document.getElementById('reviewTitle').value.trim();
    const year = parseInt(document.getElementById('reviewYear').value);
    const type = document.getElementById('reviewType').value;
    const rating = parseFloat(document.getElementById('reviewRating').value);
    const duration = document.getElementById('reviewDuration').value.trim();
    const language = document.getElementById('reviewLanguage').value.trim();
    const genreInput = document.getElementById('reviewGenre').value.trim();
    const ottInput = document.getElementById('reviewOTT').value.trim();
    const poster = document.getElementById('reviewPoster').value.trim();
    const backdrop = document.getElementById('reviewBackdrop').value.trim();
    const trailer = document.getElementById('reviewTrailer').value.trim();
    const verdict = document.getElementById('reviewVerdict').value.trim();
    const prosInput = document.getElementById('reviewPros').value.trim();
    const consInput = document.getElementById('reviewCons').value.trim();
    const storyRating = parseFloat(document.getElementById('ratingStory').value);
    const actingRating = parseFloat(document.getElementById('ratingActing').value);
    const directionRating = parseFloat(document.getElementById('ratingDirection').value);
    const musicRating = parseFloat(document.getElementById('ratingMusic').value);
    
    // Validate required fields
    if (!title || !year || !type || rating === undefined || !duration || !language || !genreInput || !verdict || !prosInput) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Process genres
    const genre = genreInput.split(',').map(g => g.trim()).filter(g => g);
    
    // Process OTT platforms
    const ott = ottInput ? ottInput.split(',').map(o => o.trim()).filter(o => o) : [];
    
    // Process pros
    const pros = prosInput.split('\n').map(p => p.trim()).filter(p => p);
    
    // Process cons
    const cons = consInput ? consInput.split('\n').map(c => c.trim()).filter(c => c) : ['None'];
    
    // Create review object
    const newReview = {
        id: allReviews.length > 0 ? Math.max(...allReviews.map(r => r.id)) + 1 : 1,
        title,
        year,
        type,
        rating,
        poster: poster || '',
        backdrop: backdrop || '',
        duration,
        genre,
        language,
        ott,
        verdict,
        pros,
        cons,
        ratings: {
            story: storyRating,
            acting: actingRating,
            direction: directionRating,
            music: musicRating
        },
        trailer: trailer || ''
    };
    
    // Add series-specific fields if type is series
    if (type === 'series') {
        const seasonsInput = document.getElementById('reviewSeasons').value.trim();
        const bingeMeter = document.getElementById('reviewBingeMeter').value;
        
        if (seasonsInput) {
            const seasons = [];
            seasonsInput.split('\n').forEach(line => {
                const parts = line.split(':');
                if (parts.length === 2) {
                    const seasonNum = parseInt(parts[0].trim());
                    const seasonRating = parseFloat(parts[1].trim());
                    if (seasonNum && seasonRating) {
                        seasons.push({ season: seasonNum, rating: seasonRating });
                    }
                }
            });
            if (seasons.length > 0) {
                newReview.seasons = seasons;
            }
        }
        
        if (bingeMeter) {
            newReview.bingeMeter = bingeMeter;
        }
    }
    
    // Add to reviews array
    allReviews.push(newReview);
    
    // Save to localStorage
    saveReviews();
    
    // Update reviewsData in script.js if it exists (for other pages)
    if (typeof reviewsData !== 'undefined') {
        // Check if review already exists
        const existingIndex = reviewsData.findIndex(r => r.id === newReview.id);
        if (existingIndex === -1) {
            reviewsData.push(newReview);
        }
    }
    
    // Show success message
    alert(`Review "${title}" created successfully!`);
    
    // Reset form
    document.getElementById('createReviewForm').reset();
    
    // Switch to read tab and refresh
    switchTab('read');
    renderReviews();
}

// ===== SETUP FILTERS =====
function setupFilters() {
    const searchInput = document.getElementById('dashboardSearch');
    const typeFilter = document.getElementById('dashboardTypeFilter');
    const sortSelect = document.getElementById('dashboardSort');
    
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                renderReviews();
            }, 300);
        });
    }
    
    if (typeFilter) {
        typeFilter.addEventListener('change', () => {
            renderReviews();
        });
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            renderReviews();
        });
    }
}

// ===== GO TO TOP FUNCTION =====
function goToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== SHOW/HIDE GO TO TOP BUTTON =====
window.addEventListener('scroll', () => {
    const goToTopBtn = document.getElementById('goToTopBtn');
    if (goToTopBtn) {
        if (window.pageYOffset > 300) {
            goToTopBtn.classList.add('show');
        } else {
            goToTopBtn.classList.remove('show');
        }
    }
});

