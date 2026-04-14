import { apiResponse } from "@/lib/helpers";
import UserModel from "@/models/user.model";


export const getUserById = async (id) => {
  const user = await UserModel.findById(id);
  if(!user) {
    return apiResponse(false, 404, 'User not found')
  }
   return apiResponse(true, 200, 'User found', user)
};

export const userEmailVarificationById = async (id) => {
  const user = await UserModel.findById(id);
  if(!user) {
    return apiResponse(false, 404, 'User not found')
  }
  user.isEmailVerified = true;
  await user.save()
  return apiResponse(true, 200, 'Email Verification successfully');
};

export const getUserByEmail = async (email) => {
  const user = await UserModel.findOne({ deletedAt: null, email }).select('+password');
  if(!user) {
    return apiResponse(false, 404, 'User not found', user)
  }
   return apiResponse(true, 200, 'User found', user)
};

export const verifyUserPassword = async (user, password) => {
  const isPasswordVerified = await user.comparePassword(password)
  if(!isPasswordVerified) {
    return apiResponse(false, 400, 'Invalid Credentials')
  }
   return apiResponse(true, 200, 'password verified')
};