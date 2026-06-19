/**
 * contact.js — Contact Form Validator
 * Handles real-time client-side form validation, submit control, and success alerts.
 */

export function initContact() {
  const form = document.getElementById('contact-form');
  const successState = document.getElementById('contact-success');
  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: (val) => val.trim().length > 0 ? '' : 'Name is required.'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (val) => {
        if (!val.trim()) return 'Email address is required.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(val) ? '' : 'Please enter a valid email address.';
      }
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subject-error'),
      validate: (val) => val.trim().length > 0 ? '' : 'Subject is required.'
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (val) => {
        if (!val.trim()) return 'Message is required.';
        return val.trim().length >= 15 ? '' : 'Message must be at least 15 characters long.';
      }
    }
  };

  // Add real-time event listeners
  Object.keys(fields).forEach(key => {
    const { input } = fields[key];
    if (!input) return;

    ['input', 'blur'].forEach(evtType => {
      input.addEventListener(evtType, () => validateField(key));
    });
  });

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;
    Object.keys(fields).forEach(key => {
      const isValid = validateField(key);
      if (!isValid) isFormValid = false;
    });

    if (isFormValid) {
      // Simulate API submit
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner animate-spin"></i> Sending...';

      setTimeout(() => {
        // Show success state
        form.reset();
        Object.keys(fields).forEach(key => {
          const { input } = fields[key];
          if (input) {
            input.classList.remove('success', 'error');
          }
        });
        
        form.style.display = 'none';
        if (successState) {
          successState.classList.add('show');
          successState.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        showToast('Message sent successfully! We will get back to you shortly.', 'success');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }, 1500);
    } else {
      showToast('Please fix the errors in the form before submitting.', 'error');
    }
  });

  // Reset form success state
  const resetBtn = document.getElementById('contact-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (successState) successState.classList.remove('show');
      form.style.display = 'block';
    });
  }

  function validateField(key) {
    const { input, error, validate } = fields[key];
    if (!input || !error) return false;

    const errMsg = validate(input.value);

    if (errMsg) {
      input.classList.add('error');
      input.classList.remove('success');
      error.textContent = errMsg;
      error.classList.add('visible');
      return false;
    } else {
      input.classList.add('success');
      input.classList.remove('error');
      error.textContent = '';
      error.classList.remove('visible');
      return true;
    }
  }
}

// Toast notification helper
export function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
  
  toast.innerHTML = `
    <span class="toast__icon"><i class="fa-solid ${icon}"></i></span>
    <span class="toast__text">${message}</span>
  `;

  document.body.appendChild(toast);

  // Trigger animation reflow
  setTimeout(() => toast.classList.add('show'), 50);

  // Remove toast after 4s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}
