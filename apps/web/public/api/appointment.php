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

function smtpRead($socket): string {
    $response = '';
    while (($line = fgets($socket, 515)) !== false) {
        $response .= $line;
        if (strlen($line) < 4 || $line[3] === ' ') {
            return $response;
        }
    }
    throw new RuntimeException('SMTP server closed the connection unexpectedly.');
}

function smtpExpect($socket, array $expectedCodes): string {
    $response = smtpRead($socket);
    $code = (int)substr($response, 0, 3);
    if (!in_array($code, $expectedCodes, true)) {
        throw new RuntimeException('SMTP server returned ' . $code . ': ' . trim($response));
    }
    return $response;
}

function smtpCommand($socket, string $command, array $expectedCodes): string {
    if (fwrite($socket, $command . "\r\n") === false) {
        throw new RuntimeException('Could not write to the SMTP server.');
    }
    return smtpExpect($socket, $expectedCodes);
}

function sendSmtpMail(array $config, string $replyTo, string $subject, string $body): void {
    $host = (string)$config['host'];
    $port = (int)$config['port'];
    $encryption = strtolower((string)$config['encryption']);
    $username = (string)$config['username'];
    $password = (string)$config['password'];
    $from = (string)$config['from_email'];
    $fromName = (string)($config['from_name'] ?? 'Susthodisha Website');
    $to = (string)$config['to_email'];

    $transport = $encryption === 'ssl' ? 'ssl://' : '';
    $socket = @stream_socket_client(
        $transport . $host . ':' . $port,
        $errorNumber,
        $errorMessage,
        20,
        STREAM_CLIENT_CONNECT
    );
    if (!$socket) {
        throw new RuntimeException('SMTP connection failed: ' . $errorMessage . ' (' . $errorNumber . ')');
    }

    stream_set_timeout($socket, 20);
    try {
        smtpExpect($socket, [220]);
        $serverName = preg_replace('/[^a-zA-Z0-9.-]/', '', (string)($_SERVER['HTTP_HOST'] ?? 'susthodisha.com'));
        smtpCommand($socket, 'EHLO ' . ($serverName ?: 'susthodisha.com'), [250]);

        if ($encryption === 'tls') {
            smtpCommand($socket, 'STARTTLS', [220]);
            if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('Could not establish SMTP TLS encryption.');
            }
            smtpCommand($socket, 'EHLO ' . ($serverName ?: 'susthodisha.com'), [250]);
        }

        smtpCommand($socket, 'AUTH LOGIN', [334]);
        smtpCommand($socket, base64_encode($username), [334]);
        smtpCommand($socket, base64_encode($password), [235]);
        smtpCommand($socket, 'MAIL FROM:<' . $from . '>', [250]);
        smtpCommand($socket, 'RCPT TO:<' . $to . '>', [250, 251]);
        smtpCommand($socket, 'DATA', [354]);

        $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $messageIdDomain = substr(strrchr($from, '@') ?: '@susthodisha.com', 1);
        $headers = [
            'Date: ' . date(DATE_RFC2822),
            'From: ' . $fromName . ' <' . $from . '>',
            'To: <' . $to . '>',
            'Reply-To: ' . $replyTo,
            'Subject: ' . $encodedSubject,
            'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . $messageIdDomain . '>',
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: 8bit'
        ];
        $normalizedBody = str_replace(["\r\n", "\r"], "\n", $body);
        $normalizedBody = str_replace("\n", "\r\n", $normalizedBody);
        $message = implode("\r\n", $headers) . "\r\n\r\n" . $normalizedBody;
        $message = preg_replace('/(^|\r\n)\./', '$1..', $message);

        if (fwrite($socket, $message . "\r\n.\r\n") === false) {
            throw new RuntimeException('Could not submit the email message.');
        }
        smtpExpect($socket, [250]);
        smtpCommand($socket, 'QUIT', [221]);
    } finally {
        fclose($socket);
    }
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

$configPath = __DIR__ . '/mail-config.php';
if (!is_file($configPath)) {
    error_log('Susthodisha appointment SMTP is not configured: api/mail-config.php is missing.');
    respond(503, ['success' => false, 'message' => 'Appointment email is not configured yet. Please call the clinic directly.']);
}

$config = require $configPath;
$requiredConfig = ['host', 'port', 'encryption', 'username', 'password', 'from_email', 'to_email'];
if (!is_array($config)) {
    respond(503, ['success' => false, 'message' => 'Appointment email is not configured correctly. Please call the clinic directly.']);
}
foreach ($requiredConfig as $key) {
    if (!isset($config[$key]) || trim((string)$config[$key]) === '') {
        error_log('Susthodisha appointment SMTP configuration is missing: ' . $key);
        respond(503, ['success' => false, 'message' => 'Appointment email is not configured correctly. Please call the clinic directly.']);
    }
}

if (!filter_var((string)$config['username'], FILTER_VALIDATE_EMAIL) ||
    !filter_var((string)$config['from_email'], FILTER_VALIDATE_EMAIL) ||
    !filter_var((string)$config['to_email'], FILTER_VALIDATE_EMAIL) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    !in_array(strtolower((string)$config['encryption']), ['ssl', 'tls'], true)) {
    error_log('Susthodisha appointment SMTP configuration contains an invalid email or encryption setting.');
    respond(503, ['success' => false, 'message' => 'Appointment email is not configured correctly. Please call the clinic directly.']);
}

$subject = 'New appointment request - Susthodisha';
$body = "A new appointment request has been submitted on the Susthodisha website.\n\n"
    . "Patient name: {$name}\n"
    . "Email: {$email}\n"
    . "Phone: {$phone}\n"
    . "Preferred date: {$date}\n"
    . "Preferred time: " . ($time !== '' ? $time : 'Not specified') . "\n"
    . "Service: {$services[$service]}\n"
    . "Additional notes: " . ($notes !== '' ? $notes : 'None') . "\n\n"
    . "Submitted at: " . date('Y-m-d H:i:s') . " (Asia/Kolkata)\n";

try {
    sendSmtpMail($config, $email, $subject, $body);
} catch (Throwable $error) {
    error_log('Susthodisha appointment SMTP delivery failed: ' . $error->getMessage());
    respond(503, ['success' => false, 'message' => 'We could not send your appointment request right now. Please call the clinic directly.']);
}

respond(200, ['success' => true, 'message' => 'Your appointment request has been emailed to our team. We will contact you shortly.']);
