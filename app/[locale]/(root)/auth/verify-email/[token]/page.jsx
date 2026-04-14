'use client';

import React, { use, useEffect, useState } from 'react'
import axios from 'axios';
import { STOREFRONT_LOGIN_ROUTE } from '@/routes/StorefrontRoute';

const EmailVerification = ({params}) => {
  const {token} = use(params);
  const [isVerified, setIsVerified] = useState(false);
  useEffect(()=>{
    const verify = async() =>{
      const {data: verificationResponse} = await axios.post(`/api/auth/verify-email`, {token})
      if(verificationResponse.success) {
        setIsVerified(true);
      }
    }

    verify();
  },[token])
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        {isVerified ? (
          <>
            <div className="text-green-500 text-5xl mb-4">✔</div>
            <h2 className="text-2xl font-bold text-gray-800">
              Email Verified 🎉
            </h2>
            <p className="text-gray-600 mt-2">
              Your account has been successfully verified.
            </p>

            <a
              href={STOREFRONT_LOGIN_ROUTE}
              className="inline-block mt-6 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition"
            >
              Go to Login
            </a>
          </>
        )
        : (
          <>
            <div className="text-red-500 text-5xl mb-4">✖</div>
            <h2 className="text-2xl font-bold text-gray-800">
              Verification Failed
            </h2>
            <p className="text-gray-600 mt-2">
              The link is invalid or expired.
            </p>

            <a
              href="/resend-verification"
              className="inline-block mt-6 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition"
            >
              Resend Email
            </a>
          </>
        )}

      </div>
    </div>
  )
}

export default EmailVerification