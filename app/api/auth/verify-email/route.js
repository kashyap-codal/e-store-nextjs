import { connectDB } from "@/lib/db"
import { apiResponse, catchError } from "@/lib/helpers"
import { userEmailVarificationById } from "@/services/user.service";
import { jwtVerify } from "jose";
import { isValidObjectId } from "mongoose";

export const POST = async (request) => {
  try {
    await connectDB()
    const {token} = await request.json();
    if(!token) {
      return apiResponse(false, 400, 'Missing token');
    }
    
    const secret = new TextEncoder().encode(process.env.SECRET_KEY);
    const decoded = await jwtVerify(token, secret);
    const userId = decoded.payload.userId;

    if(!isValidObjectId(userId)) {
      return apiResponse(false, 400, 'Invalid User');
    }
    return await userEmailVarificationById(userId);

  } catch (error) {
    return catchError(error)
  }
}