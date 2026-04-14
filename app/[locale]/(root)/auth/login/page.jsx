'use client';
import { Card, CardContent } from '@/components/ui/card'
import React, { useState } from 'react'
import Logo from '@/public/images/e-store-logo.png'
import Image from 'next/image'
import { zodSchema } from '@/lib/zodSchema'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import Button from '@/components/Application/Button';
import z from 'zod';
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa";
import Link from 'next/link';
import { STOREFRONT_SIGNUP_ROUTE } from '@/routes/StorefrontRoute';
import { useTranslations } from 'next-intl';
import { showToast } from '@/lib/clientHelpers';
import axios from 'axios';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [isTypePassword, setIsTypePassword] = useState(true);
  const t = useTranslations('pages.login'); 

  const formSchema = zodSchema.pick({
    email: true
  }).extend({
    password: z.string().min(3, t('fields.password.label') + ' is required.') // dynamic error message
  })

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  })

  const handleLoginSubmit = async(values) => {
    try {
      setLoading(true);
      const { data: loginResponse} = await axios.post(`/api/auth/users/login`, values);

      if(!loginResponse.success) {
        throw new Error(loginResponse.message)
      }
      // form.reset();
      console.log('loginResponse', loginResponse);
      showToast('success', loginResponse.message) 
    } catch (error) {
       console.log('loginResponse error', error);
      showToast('error', error.message) 
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className='w-[450px]'>
      <CardContent>
        <div className='flex justify-center'>
          <Image src={Logo.src} width={Logo.width} height={Logo.height} alt='logo' className='max-w-[200px]'/>
        </div>

        <div className='text-center'>
          <h1 className='text-3xl font-bold'>{t('heading')}</h1>
          <p>{t('subheading')}</p>
        </div>

        <div className='mt-5'>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleLoginSubmit)} className="space-y-8">

              {/* Email Field */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('fields.email.label')}</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder={t('fields.email.placeholder')}
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Password Field */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('fields.password.label')}</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={isTypePassword ? 'password' : 'text'}
                          placeholder={t('fields.password.placeholder')}
                          {...field}
                        />
                        <Button
                          type="button"
                          onClick={() => setIsTypePassword(!isTypePassword)}
                          className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer text-card-foreground bg-transperent hover:bg-transperent"
                        >
                          {isTypePassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Login Button */}
              <Button type="submit" loading={loading} className="w-full cursor-pointer">
                {t('login_button')}
              </Button>

              {/* Signup Link */}
              <div className='mb-3 text-center'>
                <p>{t('dont_have_an_account')} <Link href={STOREFRONT_SIGNUP_ROUTE} className='text-primary'>{t('signup')}</Link></p>
              </div>

              {/* Forgot Password Link */}
              <div className='text-center'>
                <p><Link href="#" className='text-primary'>{t('forgot_password')}</Link></p>
              </div>

            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  )
}

export default Login