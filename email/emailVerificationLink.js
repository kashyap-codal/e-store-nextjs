export const emailVerificationLink = (link) => {
  const html = `
<!DOCTYPE html>

<html lang="en">

<head>
  <meta charset="UTF-8">
  <title>Email Verification</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #f4f6f8;
      font-family: Arial, sans-serif;
    }

    .container {
      width: 100%;
      padding: 20px 0;
      background-color: #f4f6f8;
    }

    .email-box {
      width: 600px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
    }

    .header {
      background: #5ea500;
      color: #ffffff;
      text-align: center;
      padding: 20px;
      font-size: 24px;
      font-weight: bold;
    }

    .content {
      padding: 30px;
      color: #333333;
    }

    .content h2 {
      margin-top: 0;
    }

    .btn {
      display: inline-block;
      background: #5ea500;
      color: #ffffff !important;
      padding: 14px 28px;
      text-decoration: none;
      border-radius: 6px;
      font-weight: bold;
      margin: 20px 0;
    }

    .link {
      word-break: break-all;
      color: #5ea500;
      font-size: 13px;
    }

    .footer {
      background: #f9fafb;
      text-align: center;
      padding: 20px;
      font-size: 12px;
      color: #888;
    }

    @media only screen and (max-width: 620px) {
      .email-box {
        width: 90% !important;
      }

      .content {
        padding: 20px !important;
      }
    }
  </style>

</head>

<body>

  <div class="container">
    <div class="email-box">
      <div class="header">
        {{app_name}}
      </div>

      <div class="content">
        <h2>Verify your email</h2>

        <p>Hi {{user_name}},</p>

        <p>
          Thanks for signing up! Please confirm your email address by clicking the button below.
        </p>

        <div style="text-align:center;">
          <a href=${link} class="btn">
            Verify Email
          </a>
        </div>

        <p>Or copy and paste this link into your browser:</p>

        <p class="link">
          ${link}
        </p>

        <p style="font-size:13px; color:#999;">
          This link will expire in {{expiry_time}}.
        </p>

        <p>
          If you didn’t create an account, you can safely ignore this email.
        </p>

        <p style="margin-top:30px;">
          Thanks,<br />
          <strong>{{app_name}} Team</strong>
        </p>
      </div>

      <div class="footer">
        © {{year}} {{app_name}}. All rights reserved.
      </div>

    </div>

  </div>

</body>

</html>

      `;

  return html;
};