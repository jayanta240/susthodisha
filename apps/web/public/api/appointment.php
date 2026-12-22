<?php
declare(strict_types=1);

date_default_timezone_set('Asia/Kolkata');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $payload): void {
    http_response_code($status);
    echo json_encode($payload);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['success' => false, 'message' => 'Method not allowed.']);
}

$contentType = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
if (strpos($contentType, 'application/json') === false) {
    respond(415, ['success' => false, 'message' => 'Unsupported request format.']);
}

if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 12000) {
    respond(413, ['success' => false, 'message' => 'The submitted form is too large.']);
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    respond(400, ['success' => false, 'message' => 'Please submit the form again.']);
}

// Quietly accept bot submissions without sending mail.
if (!empty($data['website'])) {
    respond(200, ['success' => true, 'message' => 'Your request has been received.']);
}

$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$date = trim((string)($data['date'] ?? ''));
$time = trim((string)($data['time'] ?? ''));
$service = trim((string)($data['service'] ?? ''));
$notes = trim((string)($data['notes'] ?? ''));

$services = [
    'diagnostic-tests' => 'Diagnostic Tests',
    'complete-eye-care' => 'Complete Eye Care',
    'first-aid-and-vaccination' => 'First Aid & Vaccination',
    'physiotherapy' => 'Physiotherapy',
    'home-nursing' => 'Home Nursing',
    'home-ecg' => 'Home ECG',
    'free-cataract-surgery' => 'Free Cataract Surgery',
    'affordable-ambulance-services' => 'Ambulance Services',
    'doctor-consultation' => 'Doctor Consultation'
];

if ($name === '' || mb_strlen($name) > 100 || !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    mb_strlen($email) > 254 || $phone === '' || !preg_match('/^[0-9+() .-]{7,20}$/', $phone) ||
    !isset($services[$service])) {
    respond(422, ['success' => false, 'message' => 'Please check your name, email, phone number and selected service.']);
}

$dateObject = DateTime::createFromFormat('Y-m-d', $date);
if (!$dateObject || $dateObject->format('Y-m-d') !== $date || $date < date('Y-m-d')) {
    respond(422, ['success' => false, 'message' => 'Please select a valid appointment date.']);
}

if ($time !== '' && !preg_match('/^(?:[01]\d|2[0-3]):[0-5]\d$/', $time)) {
    respond(422, ['success' => false, 'message' => 'Please select a valid preferred time.']);
}
if (mb_strlen($notes) > 2000) {
    respond(422, ['success' => false, 'message' => 'Please keep additional notes under 2,000 characters.']);
}

// Prevent header injection; customer-provided data is included only in the message body.
$subject = 'New appointment request - Susthodisha';
$body = "A new appointment request has been submitted on the Susthodisha website.\n\n"
    . "Patient name: {$name}\n"
    . "Email: {$email}\n"
    . "Phone: {$phone}\n"
    . "Preferred date: {$date}\n"
    . "Preferred time: " . ($time !== '' ? $time : 'Not specified') . "\n"
    . "Service: {$services[$service]}\n"
    . "Additional notes: " . ($notes !== '' ? $notes : 'None') . "\n\n"
    . "Submitted at: " . date('Y-m-d H:i:s') . " (server time)\n";

$from = 'admin@susthodisha.com';
$headers = [
    'From' => 'Susthodisha Website <' . $from . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'X-Mailer' => 'PHP/' . phpversion()
];

$headerLines = [];
foreach ($headers as $key => $value) {
    $headerLines[] = $key . ': ' . $value;
}

$sent = @mail('admin@susthodisha.com', $subject, $body, implode("\r\n", $headerLines));
if (!$sent) {
    error_log('Susthodisha appointment email could not be handed to the mail transport.');
    respond(503, ['success' => false, 'message' => 'We could not send your appointment request right now. Please call the clinic directly.']);
}

respond(200, ['success' => true, 'message' => 'Your appointment request has been sent. Our team will contact you shortly.']);
