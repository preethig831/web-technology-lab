<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.html'); exit; }
date_default_timezone_set('Asia/Kolkata');
function get($k) { return isset($_POST[$k]) && is_string($_POST[$k]) ? trim($_POST[$k]) : ''; }
$name = get('name'); $email = get('email'); $mobile = get('mobile'); $gender = get('gender');
$dob = get('dob'); $course = get('course'); $address = get('address');
$courses = ['B.E. Computer Science and Engineering', 'B.E. Information Science and Engineering', 'B.E. Electronics and Communication Engineering'];
$d = DateTime::createFromFormat('!Y-m-d', $dob);
$errors = [];
if (!preg_match('/^[A-Za-z .]{3,50}$/', $name)) $errors[] = 'Enter a valid name';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Enter a valid email';
if (!preg_match('/^[6-9][0-9]{9}$/', $mobile)) $errors[] = 'Enter a valid 10-digit mobile number';
if (!in_array($gender, ['Female', 'Male', 'Other'])) $errors[] = 'Select a gender';
if (!$d || $d->format('Y-m-d') !== $dob || $d > new DateTime()) $errors[] = 'Enter a valid date of birth';
if (!in_array($course, $courses)) $errors[] = 'Select a course';
if (strlen($address) < 10 || strlen($address) > 250) $errors[] = 'Address must be 10 to 250 characters';
?>
<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Registration Result</title><link rel="stylesheet" href="css/style.css"></head>
<body><div class="card">
<?php if ($errors): ?>
  <h1>Please correct these</h1>
  <ul><?php foreach ($errors as $e) echo "<li>$e</li>"; ?></ul>
  <a class="btn" href="index.html">Back to form</a>
<?php else:
  $rows = ['Student Name' => $name, 'Email ID' => $email, 'Mobile Number' => '+91 ' . $mobile, 'Gender' => $gender,
    'Date of Birth' => $d->format('d M Y') . ' (' . $d->diff(new DateTime())->y . ' years)', 'Course' => $course, 'Address' => $address]; ?>
  <h1>Registration Successful</h1>
  <p class="ok">Thank you, <?= htmlspecialchars($name) ?>! Your details were submitted successfully.</p>
  <small>Registration No: <b><?= 'REG' . date('Ymd') . '-' . rand(1000, 9999) ?></b>, <?= date('d M Y, h:i A') ?></small>
  <table><?php foreach ($rows as $k => $v) echo '<tr><th>' . $k . '</th><td>' . htmlspecialchars($v) . '</td></tr>'; ?></table>
  <a class="btn" href="index.html">New Registration</a> <button class="alt" onclick="window.print()">Print</button>
<?php endif; ?>
</div></body></html>
