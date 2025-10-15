// Client-side validation and interactivity

document.addEventListener('DOMContentLoaded', function() {
  // Form validation for invoice search
  const verifyForm = document.getElementById('verifyForm');
  
  if (verifyForm) {
    verifyForm.addEventListener('submit', function(e) {
      const invoiceInput = document.getElementById('invoice');
      const invoiceValue = invoiceInput.value.trim();
      
      // Validate invoice number format
      const validPattern = /^[\w\-]+$/;
      
      if (!invoiceValue) {
        e.preventDefault();
        alert('Please enter an invoice number.');
        invoiceInput.focus();
        return false;
      }
      
      if (!validPattern.test(invoiceValue)) {
        e.preventDefault();
        alert('Invoice number can only contain letters, numbers, underscores, and hyphens.');
        invoiceInput.focus();
        return false;
      }
      
      // Show loading state
      const submitBtn = verifyForm.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Verifying...';
      submitBtn.disabled = true;
    });
  }
  
  // Admin form validation
  const adminForms = document.querySelectorAll('.admin-form');
  
  adminForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      const requiredFields = form.querySelectorAll('input[required]');
      let isValid = true;
      
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = 'var(--error-color)';
        } else {
          field.style.borderColor = 'var(--border-color)';
        }
      });
      
      if (!isValid) {
        e.preventDefault();
        alert('Please fill in all required fields.');
        return false;
      }
    });
  });
  
  // Input sanitization
  const textInputs = document.querySelectorAll('input[type="text"]');
  
  textInputs.forEach(input => {
    input.addEventListener('input', function() {
      // Remove leading/trailing whitespace on blur
      this.addEventListener('blur', function() {
        this.value = this.value.trim();
      });
    });
  });
  
  // Confirmation for delete actions
  const deleteForms = document.querySelectorAll('form[action*="/delete/"]');
  
  deleteForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      const confirmed = confirm('Are you sure you want to delete this invoice? This action cannot be undone.');
      if (!confirmed) {
        e.preventDefault();
        return false;
      }
    });
  });
  
  // Auto-focus on first input
  const firstInput = document.querySelector('input[type="text"]');
  if (firstInput) {
    firstInput.focus();
  }
  
  // Add animation to result cards
  const resultCard = document.querySelector('.result-card');
  if (resultCard) {
    resultCard.style.opacity = '0';
    resultCard.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      resultCard.style.transition = 'all 0.5s ease';
      resultCard.style.opacity = '1';
      resultCard.style.transform = 'translateY(0)';
    }, 100);
  }
});

// Utility function to sanitize input
function sanitizeInput(input) {
  return input.trim().replace(/[<>]/g, '');
}

// Copy to clipboard functionality (for bank details)
function copyToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      alert('Copied to clipboard!');
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  } else {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      alert('Copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
    document.body.removeChild(textArea);
  }
}
