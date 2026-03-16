<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/../vendor/autoload.php';

$config = require __DIR__ . '/config.php';

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $mail = new PHPMailer(true);

    try {
        $mail->isSMTP();
        //$mail->Host = 'smtp.elasticemail.com';
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        $mail->Username = $config['smtp_username'];
        $mail->Password = $config['smtp_password'];
        $mail->SMTPSecure = 'tls';
        $mail->Port = 587;

        $mail->SMTPDebug = 2;
        // $mail->Debugoutput = function($str, $level) {
        //     // Collect debug lines in a session or output buffer
        //     echo htmlspecialchars($str) . "<br>";
        // };;
        $mail->Debugoutput = 'html';

        // Email addresses
        $mail->setFrom($config['smtp_username'], 'Portfolio Contact');
        $mail->addAddress('bedonnoe@hotmail.com'); // Recipient

        $mail->isHTML(true);
        $mail->Subject = $_POST['subject'];
        $mail->Body = "
            <strong>Name:</strong> {$_POST['name']}<br>
            <strong>Email:</strong> {$_POST['email']}<br>
            <strong>Subject:</strong> {$_POST['subject']}<br><br>
            <strong>Message:</strong><br>{$_POST['message']}
        ";

        $mail->send();
        echo "Message sent!";
    } catch (Exception $e) {
        $err = addslashes($mail->ErrorInfo);
        echo "<script>alert('Message could not be sent. Error: {$err}');</script>";
    }
}
?>