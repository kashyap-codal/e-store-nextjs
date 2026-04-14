import { emailVerificationLink } from "@/email/emailVerificationLink";
import { connectDB } from "@/lib/db"
import { catchError, apiResponse, sendMail } from "@/lib/helpers";
import { zodSchema } from "@/lib/zodSchema";
import UserModel from "@/models/user.model";
import { SignJWT } from "jose";
import { NextResponse } from "next/server";

export const POST = async (request) => {

  try {
    await connectDB();

    const validationSchema = zodSchema.pick({
      name: true, email: true, password: true
    })

    const payload = await request.json();
    const validatedData = validationSchema.safeParse(payload)

    if(!validatedData.success) {
      return apiResponse(false, 401, 'Invalid or missing field', validatedData.error)
    } 

    const {name, email, password} = validatedData.data;

    const checkUser = await UserModel.exists({email});

    if(checkUser) {
      return apiResponse(false, 409, 'User already exist!')
    }

    const newUser = new UserModel({
      name, email, password
    })
    await newUser.save();
    
    const secret = new TextEncoder().encode(process.env.SECRET_KEY)
    const token = await new SignJWT({userId: newUser._id.toString()})
      .setIssuedAt()
      .setExpirationTime('1h')
      .setProtectedHeader({alg: 'HS256'})
      .sign(secret)

    await sendMail('Email verification', email, emailVerificationLink(`${process.env.NEXT_PUBLIC_BASE_URL}/en/auth/verify-email/${token}`))

    return apiResponse(true, 200, 'User Created, Verify your email');

  } catch (error){
    return catchError(error)
  }

}