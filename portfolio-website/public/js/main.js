document.addEventListener('DOMContentLoaded', () => {
  // Select DOM Elements
  const header = document.querySelector('.main-header');
  const hamburger = document.getElementById('hamburger-toggle');
  const mobileMenu = document.getElementById('mobile-menu-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const navLinks = document.querySelectorAll('.desktop-nav a');
  const sections = document.querySelectorAll('section');
  const projectsContainer = document.getElementById('projects-container');
  const contactForm = document.getElementById('portfolio-contact-form');
  const currentYearSpan = document.getElementById('current-year');

  // Set current year in footer dynamically
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------
   * 1. Header Scroll Sticky Effect
   * --------------------------------------------------- */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ---------------------------------------------------
   * 2. Mobile Hamburger Toggle Menu
   * --------------------------------------------------- */
  const toggleMobileMenu = () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    hamburger.classList.toggle('is-active');
    hamburger.setAttribute('aria-expanded', isOpen);
    
    // Prevent background scrolling when menu is open
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  hamburger.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when clicking a link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('is-open')) {
        toggleMobileMenu();
      }
    });
  });

  /* ---------------------------------------------------
   * 3. Intersection Observers for Scroll Animations & Nav Highlighting
   * --------------------------------------------------- */
  
  // Section entry fade-in observer
  const animateObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        animateObserver.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.fade-in-element').forEach(element => {
    animateObserver.observe(element);
  });

  // Active navigation link highlighting observer
  const activeNavObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Highlight desktop links
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-20% 0px -60% 0px' // Focus on viewport center
  });

  sections.forEach(section => {
    activeNavObserver.observe(section);
  });

  /* ---------------------------------------------------
   * 4. Fetch and Render Projects dynamically from API
   * --------------------------------------------------- */
  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const projects = await response.json();
      renderProjects(projects);
    } catch (err) {
      console.error('Failed to load projects:', err);
      renderErrorState(err.message);
    }
  };

  const renderProjects = (projects) => {
    // Clear skeletons
    projectsContainer.innerHTML = '';

    if (!projects || projects.length === 0) {
      projectsContainer.innerHTML = `
        <div class="projects-error">
          <p class="error-heading">No Projects Found</p>
          <p class="error-text">No projects have been added to the portfolio yet. Please check back later.</p>
        </div>
      `;
      return;
    }

    projects.forEach(project => {
      // Split tech stack string to array
      const techTags = project.tech_stack.split(',').map(tag => tag.trim());
      const tagsHTML = techTags.map(tag => `<span class="tech-tag">${tag}</span>`).join('');

      // Create card structure
      const projectCard = document.createElement('div');
      projectCard.className = 'project-card card fade-in-element';
      
      projectCard.innerHTML = `
        <div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <div class="project-tech">
            ${tagsHTML}
          </div>
        </div>
        <a href="${project.live_link}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-block">
          View Project
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-icon" style="margin-left:8px;margin-right:0;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
        </a>
      `;

      projectsContainer.appendChild(projectCard);
      
      // Observe the newly created element for animations
      animateObserver.observe(projectCard);
    });
  };

  const renderErrorState = (errorMessage) => {
    projectsContainer.innerHTML = `
      <div class="projects-error">
        <p class="error-heading">Unable to Load Projects</p>
        <p class="error-text">We encountered a database error while retrieving the project portfolio. (${errorMessage})</p>
        <button id="retry-projects-btn" class="btn btn-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
          Retry Loading
        </button>
      </div>
    `;

    document.getElementById('retry-projects-btn').addEventListener('click', () => {
      // Put skeletons back
      projectsContainer.innerHTML = `
        <div class="project-skeleton card">
          <div class="skeleton-title"></div>
          <div class="skeleton-desc"></div>
          <div class="skeleton-tags"><span class="skeleton-tag"></span><span class="skeleton-tag"></span></div>
          <div class="skeleton-btn"></div>
        </div>
        <div class="project-skeleton card">
          <div class="skeleton-title"></div>
          <div class="skeleton-desc"></div>
          <div class="skeleton-tags"><span class="skeleton-tag"></span><span class="skeleton-tag"></span></div>
          <div class="skeleton-btn"></div>
        </div>
      `;
      fetchProjects();
    });
  };

  // Run projects fetch
  fetchProjects();


  /* ---------------------------------------------------
   * 5. Contact Form Client-side Validation & Submission
   * --------------------------------------------------- */
  
  // Custom Toast notification generator
  const showToast = (message, type = 'success') => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    toast.innerHTML = `
      <span class="toast-message">${message}</span>
      <span class="toast-close">&times;</span>
    `;
    
    container.appendChild(toast);
    
    // Close button event
    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      toast.style.animation = 'slideIn 0.3s ease reverse forwards';
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 5000);
  };

  // Reset error fields
  const clearFormErrors = () => {
    const errorFields = document.querySelectorAll('.form-error');
    errorFields.forEach(field => field.textContent = '');
    
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => input.classList.remove('invalid'));
  };

  // Form submit handler
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearFormErrors();

    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');
    const submitBtn = document.getElementById('form-submit-btn');
    const btnText = document.getElementById('submit-btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');

    let isValid = true;
    
    // 1. Validate Name
    if (!nameInput.value.trim()) {
      document.getElementById('error-name').textContent = 'Please enter your name.';
      nameInput.classList.add('invalid');
      isValid = false;
    }
    
    // 2. Validate Email
    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal) {
      document.getElementById('error-email').textContent = 'Please enter your email.';
      emailInput.classList.add('invalid');
      isValid = false;
    } else if (!emailPattern.test(emailVal)) {
      document.getElementById('error-email').textContent = 'Please enter a valid email address.';
      emailInput.classList.add('invalid');
      isValid = false;
    }

    // 3. Validate Message
    if (!messageInput.value.trim()) {
      document.getElementById('error-message').textContent = 'Please enter a message.';
      messageInput.classList.add('invalid');
      isValid = false;
    }

    if (!isValid) return;

    // Send Form via AJAX fetch
    try {
      // Disable UI elements during submit
      submitBtn.disabled = true;
      nameInput.disabled = true;
      emailInput.disabled = true;
      messageInput.disabled = true;
      btnSpinner.classList.remove('hidden');
      btnText.textContent = 'Sending...';

      const formData = {
        name: nameInput.value.trim(),
        email: emailVal,
        message: messageInput.value.trim()
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Server error occurred');
      }

      // Success
      showToast(result.message || 'Message sent successfully!', 'success');
      contactForm.reset();
      
    } catch (err) {
      console.error('Contact submission error:', err);
      showToast(err.message || 'Failed to send message. Please try again.', 'error');
    } finally {
      // Re-enable UI elements
      submitBtn.disabled = false;
      nameInput.disabled = false;
      emailInput.disabled = false;
      messageInput.disabled = false;
      btnSpinner.classList.add('hidden');
      btnText.textContent = 'Send Message';
    }
  });

});
