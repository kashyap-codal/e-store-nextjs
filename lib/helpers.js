import { NextResponse } from "next/server"
import nodemailer from 'nodemailer'

export const apiResponse = (success, statusCode, message, data={}) => {
  return NextResponse.json({
    success, statusCode, message, data
  })
}

export const catchError = (error, message) => {
  // duplicate key error
  if(error.code === 11000) {
    const keys = Object.keys(error.keyPattern).join(',')
    error.message = `Duplicate Keys ${keys}. This fields value must be unique.`
  }

  let errorObj = {};
  
  if(process.env.NODE_ENV === 'development') {
    errorObj = {
      message: error.message,
      error
    }
  } else {
    errorObj = {
      message: message || 'Internal server error',
    }
  }

  return apiResponse(false, error.code, errorObj.message)
}



export const sendMail = async (subject, receiver, body) => {
  const transporter = nodemailer.createTransport({
    host: process.env.NODEMAILER_HOST,
    port: process.env.NODEMAILER_PORT,
    secure: false,
    auth: {
      user: process.env.NODEMAILER_EMAIL,
      pass: process.env.NODEMAILER_PASSWORD,
    },
  });

  const options = {
    from: `"Kashyap Codal" <${process.env.NODEMAILER_EMAIL}>`,
    to: receiver,
    subject,
    html: body
  }

  try {
    await transporter.sendMail(options);
    return { success: true, message: 'Email sent successfully!' }
  } catch (error) {
    return { success: false, message: error.message }
  }
}

export const generateOTP = () => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  return otp;
}