// API Configuration
const API_URL = 'http://localhost:3000';

// Check authentication on page load
document.addEventListener('DOMContentLoaded', async () => {
  await checkAuthStatus();
});

// Toggle between login and register forms
function toggleForms() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  loginForm.classList.toggle('active');
  registerForm.classList.toggle('active');

  document.getElementById('loginError').classList.remove('show');
  document.getElementById('registerError').classList.remove('show');
}

// Register
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = document.getElementById('regUsername').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;
  const errorDiv = document.getElementById('registerError');

  try {
    const response = await fetch(`${API_URL}/api/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, email, password, confirmPassword })
    });

    const data = await response.json();

    if (response.ok) {
      errorDiv.classList.remove('show');
      alert('Registration successful! Please login.');
      toggleForms();
      document.getElementById('registerForm').reset();
    } else {
      errorDiv.textContent = data.message;
      errorDiv.classList.add('show');
    }
  } catch (error) {
    errorDiv.textContent = 'An error occurred. Please try again.';
    errorDiv.classList.add('show');
  }
});

// Login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;
  const errorDiv = document.getElementById('loginError');

  try {
    const response = await fetch(`${API_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (response.ok) {
      errorDiv.classList.remove('show');
      document.getElementById('loginForm').reset();
      await checkAuthStatus();
    } else {
      errorDiv.textContent = data.message;
      errorDiv.classList.add('show');
    }
  } catch (error) {
    errorDiv.textContent = 'An error occurred. Please try again.';
    errorDiv.classList.add('show');
  }
});

// Check authentication status
async function checkAuthStatus() {
  try {
    const response = await fetch(`${API_URL}/api/auth-status`, {
      credentials: 'include'
    });
    const data = await response.json();

    if (data.authenticated) {
      document.getElementById('authContainer').style.display = 'none';
      document.getElementById('dashboardContainer').style.display = 'block';
      document.getElementById('welcomeUsername').textContent = data.username;
      loadReviews();
    } else {
      document.getElementById('authContainer').style.display = 'block';
      document.getElementById('dashboardContainer').style.display = 'none';
    }
  } catch (error) {
    console.error('Error checking auth status:', error);
  }
}

// Add Review
document.getElementById('reviewForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const title = document.getElementById('reviewTitle').value;
  const content = document.getElementById('reviewContent').value;
  const rating = document.getElementById('reviewRating').value;
  const errorDiv = document.getElementById('reviewError');
  const successDiv = document.getElementById('reviewSuccess');

  try {
    const response = await fetch(`${API_URL}/api/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ title, content, rating: parseInt(rating) })
    });

    const data = await response.json();

    if (response.ok) {
      errorDiv.classList.remove('show');
      successDiv.textContent = 'Review added successfully!';
      successDiv.classList.add('show');
      document.getElementById('reviewForm').reset();
      
      setTimeout(() => {
        successDiv.classList.remove('show');
      }, 3000);

      await loadReviews();
    } else {
      successDiv.classList.remove('show');
      errorDiv.textContent = data.message;
      errorDiv.classList.add('show');
    }
  } catch (error) {
    successDiv.classList.remove('show');
    errorDiv.textContent = 'An error occurred. Please try again.';
    errorDiv.classList.add('show');
  }
});

// Load Reviews
async function loadReviews() {
  try {
    const response = await fetch(`${API_URL}/api/reviews`, {
      credentials: 'include'
    });
    const reviews = await response.json();
    const reviewsList = document.getElementById('reviewsList');

    if (reviews.length === 0) {
      reviewsList.innerHTML = '<p class="loading">No reviews yet. Add one above!</p>';
      return;
    }

    reviewsList.innerHTML = reviews.map(review => {
      const date = new Date(review.created_at).toLocaleDateString();
      const stars = '⭐'.repeat(review.rating);
      
      return `
        <div class="review-item">
          <div class="review-title">${escapeHtml(review.title)}</div>
          <div class="review-rating">${stars} (${review.rating}/5)</div>
          <div class="review-content">${escapeHtml(review.content)}</div>
          <div class="review-meta">Posted on ${date}</div>
        </div>
      `;
    }).join('');
  } catch (error) {
    console.error('Error loading reviews:', error);
  }
}

// Logout
async function logout() {
  try {
    await fetch(`${API_URL}/api/logout`, { 
      method: 'POST',
      credentials: 'include'
    });
    await checkAuthStatus();
  } catch (error) {
    console.error('Error logging out:', error);
  }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
