$(document).ready(function() {
  // Form validation
  $('#appForm').on('submit', function(e) {
    let errors = [];
    
    // Clear previous errors
    $('#formErrors').removeClass('show').html('');
    
    // Validate full name
    const fullname = $('#fullname').val().trim();
    if (fullname.length < 3) {
      errors.push('Full name must be at least 3 characters long');
    }
    
    // Validate email
    const email = $('#email').val().trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errors.push('Please enter a valid email address');
    }
    
    // Validate phone
    const phone = $('#phone').val().trim();
    const phonePattern = /^[0-9]{10,15}$/;
    if (!phonePattern.test(phone.replace(/[\s\-\(\)]/g, ''))) {
      errors.push('Please enter a valid phone number (10-15 digits)');
    }
    
    // Validate date of birth
    const dob = $('#dob').val();
    if (!dob) {
      errors.push('Please select your date of birth');
    } else {
      const dobDate = new Date(dob);
      const today = new Date();
      const age = today.getFullYear() - dobDate.getFullYear();
      if (age < 16 || age > 100) {
        errors.push('Age must be between 16 and 100 years');
      }
    }
    
    // Validate gender
    if (!$('input[name="gender"]:checked').length) {
      errors.push('Please select your gender');
    }
    
    // Validate address
    const address = $('#address').val().trim();
    if (address.length < 10) {
      errors.push('Address must be at least 10 characters long');
    }
    
    // Validate course
    if (!$('#course').val()) {
      errors.push('Please select a course');
    }
    
    // Validate skills
    if (!$('input[name="skills[]"]:checked').length) {
      errors.push('Please select at least one skill');
    }
    
    // Validate agreement checkbox
    if (!$('#agree').is(':checked')) {
      errors.push('You must confirm that the information is correct');
    }
    
    // Display errors or submit
    if (errors.length > 0) {
      e.preventDefault();
      $('#formErrors').html('<strong>Please fix the following errors:</strong><ul><li>' + errors.join('</li><li>') + '</li></ul>').addClass('show');
      $('html, body').animate({ scrollTop: $('#formErrors').offset().top - 100 }, 500);
    }
  });
  
  // Real-time validation feedback
  $('#fullname').on('blur', function() {
    if ($(this).val().trim().length < 3) {
      $(this).css('border-color', '#e74c3c');
    } else {
      $(this).css('border-color', '#27ae60');
    }
  });
  
  $('#email').on('blur', function() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test($(this).val().trim())) {
      $(this).css('border-color', '#e74c3c');
    } else {
      $(this).css('border-color', '#27ae60');
    }
  });
  
  // Reset form styling on reset
  $('button[type="reset"]').on('click', function() {
    setTimeout(function() {
      $('input, select, textarea').css('border-color', '#ddd');
      $('#formErrors').removeClass('show').html('');
    }, 10);
  });
});
