<?php
// Check if form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize and retrieve form data
    $fullname = htmlspecialchars(trim($_POST['fullname']));
    $email = htmlspecialchars(trim($_POST['email']));
    $phone = htmlspecialchars(trim($_POST['phone']));
    $dob = htmlspecialchars(trim($_POST['dob']));
    $gender = htmlspecialchars(trim($_POST['gender']));
    $address = htmlspecialchars(trim($_POST['address']));
    $course = htmlspecialchars(trim($_POST['course']));
    
    // Handle skills array
    $skills = isset($_POST['skills']) ? $_POST['skills'] : [];
    $skillsList = implode(', ', array_map('htmlspecialchars', $skills));
    
    // Calculate age from date of birth
    $dobDate = new DateTime($dob);
    $today = new DateTime();
    $age = $today->diff($dobDate)->y;
    
    // Format date for display
    $formattedDob = date('F d, Y', strtotime($dob));
    
    // Get submission timestamp
    $submissionTime = date('F d, Y - h:i A');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Application Submitted Successfully</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main class="success-container">
        <div class="success-header">
            <div class="success-icon">✓</div>
            <h1>Application Submitted Successfully!</h1>
            <p>Thank you for your registration. Your application has been received.</p>
        </div>
        
        <h2>Application Details</h2>
        <table class="info-table">
            <tr>
                <th>Full Name</th>
                <td><?php echo $fullname; ?></td>
            </tr>
            <tr>
                <th>Email Address</th>
                <td><?php echo $email; ?></td>
            </tr>
            <tr>
                <th>Phone Number</th>
                <td><?php echo $phone; ?></td>
            </tr>
            <tr>
                <th>Date of Birth</th>
                <td><?php echo $formattedDob; ?> (Age: <?php echo $age; ?> years)</td>
            </tr>
            <tr>
                <th>Gender</th>
                <td><?php echo $gender; ?></td>
            </tr>
            <tr>
                <th>Address</th>
                <td><?php echo nl2br($address); ?></td>
            </tr>
            <tr>
                <th>Course Applied For</th>
                <td><?php echo $course; ?></td>
            </tr>
            <tr>
                <th>Skills</th>
                <td><?php echo $skillsList ? $skillsList : 'None selected'; ?></td>
            </tr>
            <tr>
                <th>Submission Time</th>
                <td><?php echo $submissionTime; ?></td>
            </tr>
        </table>
        
        <div style="text-align: center;">
            <a href="index.html" class="back-link">← Back to Form</a>
        </div>
    </main>
</body>
</html>
<?php
} else {
    // If accessed directly without POST, redirect to form
    header("Location: index.html");
    exit();
}
?>
