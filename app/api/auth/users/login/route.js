import { connectDB } from "@/lib/db";
import { apiResponse, catchError} from "@/lib/helpers";
import { zodSchema } from "@/lib/zodSchema";
import { createOTPByEmail } from "@/services/otp.service";
import { getUserByEmail, verifyUserPassword } from "@/services/user.service";
import z from "zod";

export const POST = async (request) => {
  try {
    await connectDB();
    const payload = await request.json();

    const validationSchema = zodSchema.pick({
      email: true
    }).extend({
      password: z.string()
    })

    const validatedData = validationSchema.safeParse(payload);

    if(!validatedData.success) {
      return apiResponse(false, 401, 'Invalid or missing fields', validatedData.error)
    }

    const {email, password} = validatedData.data;
    const user = await getUserByEmail(email);
    if(!user.success) {
      return apiResponse(false, 401, 'User not found')
    }
    
    if(!user.data.isEmailVerified) {
      console.log('dfsdfdf');
    }
    await verifyUserPassword(user.data, password) 

    // OTP
    await createOTPByEmail(email)


  } catch (error) {
    catchError(error)
  }
}