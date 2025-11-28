# Online Application/Registration Form

A web application built with HTML, CSS, JavaScript, jQuery, and PHP for online registration.

## Features

- Responsive registration form with multiple input types
- Client-side validation using jQuery
- Server-side processing with PHP
- Formatted display of submitted data
- Modern, styled interface

## Technologies Used

- **HTML5**: Structure and form elements
- **CSS3**: Styling and responsive design
- **JavaScript**: Form interactivity
- **jQuery**: Validation and DOM manipulation
- **PHP**: Server-side form processing

## Setup Instructions

### Local Testing with XAMPP

1. Download and install [XAMPP](https://www.apachefriends.org/)
2. Clone this repository to `C:\xampp\htdocs\registration-form`
3. Start Apache server from XAMPP Control Panel
4. Open browser and navigate to `http://localhost/registration-form`

### Files Structure

```
registration-form/
├── index.html       # Main registration form
├── style.css        # Styling and layout
├── script.js        # jQuery validation
├── process.php      # Form processing and display
└── README.md        # Documentation
```

## Form Fields

- Full Name (text input)
- Email (email input with validation)
- Phone (tel input)
- Date of Birth (date picker)
- Gender (radio buttons)
- Address (textarea)
- Course Selection (dropdown)
- Skills (checkboxes)
- Confirmation checkbox

## Validation

Client-side validation includes:
- Name length check (minimum 3 characters)
- Email format validation
- Phone number format (10-15 digits)
- Age validation (16-100 years)
- Required field checks
- Real-time visual feedback

## Hosting on GitHub

1. Create a new repository on GitHub
2. Initialize git in your project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

3. Enable GitHub Pages:
   - Go to repository Settings
   - Navigate to Pages section
   - Select main branch as source
   - Save and wait for deployment

**Note**: GitHub Pages only supports static files (HTML, CSS, JS). PHP processing won't work on GitHub Pages. For full functionality with PHP, use a hosting service that supports PHP (like 000webhost, InfinityFree, or Heroku).

## Assignment Submission

- **Programming Assignment 2** (5 marks)
- **Due Date**: December 19
- Submit your GitHub repository link in the appropriate section (WT 5A or WT 5B)

## Author

Created for Web Technology Programming Assignment 2

## License

Free to use for educational purposes
