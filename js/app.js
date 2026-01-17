// ============================================
// AXIS - Core JavaScript
// State Management & Shared Functionality
// ============================================

// ============================================
// DATA MODELS & STORAGE
// ============================================

class DataStore {
  constructor() {
    this.storageKey = 'axis_data';
    this.init();
  }

  init() {
    if (!localStorage.getItem(this.storageKey)) {
      const initialData = {
        user: {
          userId: 'user_' + Date.now(),
          name: 'Alex Chen',
          email: 'alex.chen@axis.ai',
          role: 'student',
          avatar: 'AC',
          preferredTheme: 'dark',
          accentColor: 'cyan',
          aiPreferences: {
            explanationStyle: 'balanced',
            responseDepth: 'normal',
            tutorPersonality: 'friendly'
          },
          progress: {
            flashcardsCompleted: 47,
            gamesPlayed: 12,
            deepSearches: 23,
            learningStreak: 7,
            totalProgress: 68
          },
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString()
        },
        feedback: [],
        settings: {
          motionEnabled: true,
          personalizationEnabled: true
        }
      };
      localStorage.setItem(this.storageKey, JSON.stringify(initialData));
    }
  }

  getData() {
    return JSON.parse(localStorage.getItem(this.storageKey));
  }

  saveData(data) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  getUser() {
    return this.getData().user;
  }

  updateUser(updates) {
    const data = this.getData();
    data.user = { ...data.user, ...updates };
    this.saveData(data);
    return data.user;
  }

  addFeedback(feedback) {
    const data = this.getData();
    const newFeedback = {
      feedbackId: 'fb_' + Date.now(),
      userId: data.user.userId,
      ...feedback,
      createdAt: new Date().toISOString()
    };
    data.feedback.push(newFeedback);
    this.saveData(data);
    return newFeedback;
  }

  updateProgress(progressUpdates) {
    const data = this.getData();
    data.user.progress = { ...data.user.progress, ...progressUpdates };
    this.saveData(data);
    return data.user.progress;
  }

  clearHistory() {
    const data = this.getData();
    data.user.progress = {
      flashcardsCompleted: 0,
      gamesPlayed: 0,
      deepSearches: 0,
      learningStreak: 0,
      totalProgress: 0
    };
    this.saveData(data);
  }

  exportData() {
    return JSON.stringify(this.getData(), null, 2);
  }
}

// Initialize global data store
const dataStore = new DataStore();

// ============================================
// THEME MANAGEMENT
// ============================================

class ThemeManager {
  constructor() {
    this.init();
  }

  init() {
    const user = dataStore.getUser();
    this.setTheme(user.preferredTheme);
    this.setAccentColor(user.accentColor);
  }

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    dataStore.updateUser({ preferredTheme: theme });
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
  }

  setAccentColor(color) {
    const colorMap = {
      cyan: { primary: '#06b6d4', glow: 'rgba(6, 182, 212, 0.5)' },
      blue: { primary: '#0ea5e9', glow: 'rgba(14, 165, 233, 0.5)' },
      violet: { primary: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.5)' },
      lime: { primary: '#84cc16', glow: 'rgba(132, 204, 22, 0.5)' }
    };

    const colors = colorMap[color];
    if (colors) {
      document.documentElement.style.setProperty('--accent-active', colors.primary);
      document.documentElement.style.setProperty('--glow-active', colors.glow);
      dataStore.updateUser({ accentColor: color });
    }
  }
}

const themeManager = new ThemeManager();

// ============================================
// NAVIGATION
// ============================================

function renderNavigation() {
  const user = dataStore.getUser();
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  return `
    <nav class="navbar">
      <div class="navbar-container">
        <div class="logo">AXIS</div>
        
        <ul class="nav-links">
          <li><a href="index.html" class="${currentPage === 'index.html' ? 'active' : ''}">Home</a></li>
          <li><a href="profile.html" class="${currentPage === 'profile.html' ? 'active' : ''}">Profile</a></li>
          <li><a href="feedback.html" class="${currentPage === 'feedback.html' ? 'active' : ''}">Feedback</a></li>
          <li><a href="settings.html" class="${currentPage === 'settings.html' ? 'active' : ''}">Settings</a></li>
        </ul>
        
        <div class="nav-actions">
          <div class="theme-toggle" onclick="themeManager.toggleTheme()"></div>
          <div class="user-avatar" onclick="toggleUserMenu()">${user.avatar}</div>
        </div>
        
        <button class="mobile-menu-toggle" onclick="toggleMobileMenu()">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  `;
}

function renderFloatingMenu() {
  return `
    <div class="floating-menu">
      <div class="floating-btn" onclick="navigateTo('ai-tutor.html')" title="AI Tutor">🤖</div>
      <div class="floating-btn" onclick="navigateTo('flashcards.html')" title="Flashcards">🎴</div>
      <div class="floating-btn" onclick="navigateTo('games.html')" title="Learning Games">🎮</div>
      <div class="floating-btn" onclick="navigateTo('deep-search.html')" title="Deep Search">🔍</div>
    </div>
  `;
}

function navigateTo(page) {
  window.location.href = page;
}

function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('active');
}

function toggleUserMenu() {
  // Simple logout for demo
  if (confirm('Logout?')) {
    dataStore.updateUser({ lastLogin: new Date().toISOString() });
    alert('Logged out successfully!');
  }
}

// ============================================
// MODAL UTILITIES
// ============================================

function showModal(title, message, onConfirm) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay active';
  overlay.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h3 class="modal-title">${title}</h3>
      </div>
      <p>${message}</p>
      <div class="modal-actions">
        <button class="btn btn-secondary" onclick="closeModal(this)">Cancel</button>
        <button class="btn btn-primary" onclick="confirmModal(this)">Confirm</button>
      </div>
    </div>
  `;
  
  overlay.querySelector('.btn-primary').addEventListener('click', () => {
    if (onConfirm) onConfirm();
    closeModal(overlay);
  });
  
  document.body.appendChild(overlay);
}

function closeModal(element) {
  const overlay = element.closest('.modal-overlay');
  overlay.classList.remove('active');
  setTimeout(() => overlay.remove(), 300);
}

function confirmModal(element) {
  closeModal(element);
}

function showSuccess(message) {
  const toast = document.createElement('div');
  toast.className = 'glass-card fade-in';
  toast.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 10000; padding: 1rem 1.5rem; display: flex; align-items: center; gap: 0.5rem;';
  toast.innerHTML = `
    <span style="font-size: 1.5rem;">✅</span>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================
// PROGRESS RING
// ============================================

function updateProgressRing(percentage) {
  const circle = document.querySelector('.progress-circle');
  const text = document.querySelector('.progress-text');
  
  if (circle && text) {
    const circumference = 440;
    const offset = circumference - (percentage / 100) * circumference;
    circle.style.strokeDashoffset = offset;
    text.textContent = `${percentage}%`;
  }
}

// ============================================
// STAR RATING
// ============================================

function initStarRating(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let selectedRating = 0;

  for (let i = 1; i <= 5; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    star.textContent = '⭐';
    star.dataset.rating = i;
    
    star.addEventListener('click', () => {
      selectedRating = i;
      updateStars(i);
    });
    
    star.addEventListener('mouseenter', () => {
      updateStars(i);
    });
    
    container.appendChild(star);
  }

  container.addEventListener('mouseleave', () => {
    updateStars(selectedRating);
  });

  function updateStars(rating) {
    const stars = container.querySelectorAll('.star');
    stars.forEach((star, index) => {
      if (index < rating) {
        star.classList.add('active');
      } else {
        star.classList.remove('active');
      }
    });
  }

  return {
    getRating: () => selectedRating,
    setRating: (rating) => {
      selectedRating = rating;
      updateStars(rating);
    }
  };
}

// ============================================
// FORM UTILITIES
// ============================================

function showLoading(button) {
  button.disabled = true;
  button.innerHTML = '<div class="loading-spinner"></div>';
}

function hideLoading(button, text) {
  button.disabled = false;
  button.innerHTML = text;
}

// ============================================
// ANIMATIONS
// ============================================

function animateOnScroll() {
  const elements = document.querySelectorAll('.fade-in');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  });

  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease';
    observer.observe(el);
  });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Render navigation
  const navContainer = document.getElementById('navigation');
  if (navContainer) {
    navContainer.innerHTML = renderNavigation();
  }

  // Render floating menu
  const floatingContainer = document.getElementById('floating-menu');
  if (floatingContainer) {
    floatingContainer.innerHTML = renderFloatingMenu();
  }

  // Update last login
  dataStore.updateUser({ lastLogin: new Date().toISOString() });

  // Initialize animations
  animateOnScroll();

  // Update progress ring if exists
  const user = dataStore.getUser();
  if (user.progress) {
    updateProgressRing(user.progress.totalProgress);
  }
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Export for use in other scripts
window.AXIS = {
  dataStore,
  themeManager,
  showModal,
  showSuccess,
  navigateTo,
  initStarRating,
  updateProgressRing,
  formatDate
};
