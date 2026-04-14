import { otpVerification } from "@/email/otp";
import { apiResponse, generateOTP, sendMail } from "@/lib/helpers";
import OTPModel from "@/models/otp.model"

export const getOTPByEmail = async (email) => {
  const otp = await OTPModel.findOne({email});
  if(!otp) {
    return apiResponse(false, 404, 'otp not found')
  }
  return apiResponse(true, 200, 'otp found', otp)
}

export const createOTPByEmail = async (email) => {
  await deleteOTPByEmail(email)
  const otp = generateOTP();
  const newOtp = new OTPModel({email, otp})
  await newOtp.save()
}

export const sendOTPEmail = async (email, otp) => {
  const otpEmail = await sendMail('Your Login validation code', email, otpVerification(otp))
  if(!otpEmail.success) {
    return apiResponse(false, 400, 'Failed to send OTP email');
  }
  return apiResponse(true, 200, 'OTP email sent');
}

export const deleteOTPByEmail = async (email) => {
  const otp = await OTPModel.deleteMany({email});
  if(!otp) {
    return apiResponse(false, 404, 'otp not deleted')
  }
  return apiResponse(true, 200, 'otp deleted')
}