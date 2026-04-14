export const otpVerification = (otp) => {
  const html = `
  <!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>OTP Verification</title>

<style>
body{
  margin:0;
  padding:0;
  background:#f4f6f8;
  font-family: Arial, Helvetica, sans-serif;
}

.email-wrapper{
  width:100%;
  padding:40px 0;
  display:flex;
  justify-content:center;
}

.email-container{
  width:500px;
  background:#ffffff;
  border-radius:8px;
  padding:40px;
  box-shadow:0 4px 12px rgba(0,0,0,0.08);
  text-align:center;
}

.email-title{
  font-size:24px;
  font-weight:600;
  color:#333;
  margin-bottom:10px;
}

.email-text{
  font-size:16px;
  color:#555;
  margin-bottom:30px;
}

.otp-box{
  display:inline-block;
  background:#f1f3f5;
  padding:16px 30px;
  border-radius:6px;
  font-size:32px;
  font-weight:bold;
  letter-spacing:6px;
  color:#2c3e50;
  margin-bottom:20px;
}

.expire-text{
  font-size:14px;
  color:#777;
  margin-bottom:10px;
}

.note-text{
  font-size:14px;
  color:#777;
}

.footer{
  margin-top:30px;
  padding-top:20px;
  border-top:1px solid #eee;
  font-size:12px;
  color:#999;
}
</style>

</head>

<body>

<div class="email-wrapper">

  <div class="email-container">

    <div class="email-title">
      Verification Code
    </div>

    <div class="email-text">
      Use the following One-Time Password (OTP) to complete your verification.
    </div>

    <div class="otp-box">
      ${otp}
    </div>

    <div class="expire-text">
      This code will expire in <strong>10 minutes</strong>.
    </div>

    <div class="note-text">
      If you didn’t request this code, you can safely ignore this email.
    </div>

    <div class="footer">
      © 2026 Your Company. All rights reserved.
    </div>

  </div>

</div>

</body>
</html>
  `;
  return html;
}