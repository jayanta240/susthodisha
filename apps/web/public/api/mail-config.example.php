<?php
// Copy this file to mail-config.php in the same /api/ directory.
// Replace the password with the password for the Hostinger mailbox.
// Do not commit mail-config.php or share its contents.

return [
    'host' => 'smtp.hostinger.com',
    'port' => 465,
    'encryption' => 'ssl',
    'username' => 'admin@susthodisha.com',
    'password' => 'PASTE_HOSTINGER_MAILBOX_PASSWORD_HERE',
    'from_email' => 'admin@susthodisha.com',
    'from_name' => 'Susthodisha Website',
    'to_email' => 'admin@susthodisha.com',
];
