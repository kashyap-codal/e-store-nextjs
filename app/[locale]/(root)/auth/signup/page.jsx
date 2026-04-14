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
import { STOREFRONT_LOGIN_ROUTE } from '@/routes/StorefrontRoute';
import { useTranslations } from 'next-intl';
import axios from 'axios';
import { showToast } from '@/lib/clientHelpers';

const Signup = () => {
  const [loading, setLoading] = useState(false);
  const [isTypePassword, setIsTypePassword] = useState(true);
  const t = useTranslations('pages.signup');

  const formSchema = zodSchema.pick({
    name: true,
    email: true,
    password: true
  }).extend({
    confirmPassword: z.string().min(1, t('fields.confirmPassword.label') + " is required")
  }).refine((data) => data.password === data.confirmPassword, {
    message: t('fields.confirmPassword.label') + " does not match",
    path: ['confirmPassword']
  })

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  })

  const handleSignUpSubmit = async(values) => {
    try {
      setLoading(true);
      const { data: registerResponse} = await axios.post(`/api/auth/users/register`, values);

      if(!registerResponse.success) {
        throw new Error(registerResponse.message)
      }
      form.reset();
       showToast('success', registerResponse.message) 
    } catch (error) {
      showToast('error', error.message);
    } finally {
      setLoading(false)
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
            <form onSubmit={form.handleSubmit(handleSignUpSubmit)} className="space-y-8">

              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('fields.name.label')}</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder={t('fields.name.placeholder')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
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

              {/* Password */}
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

              {/* Confirm Password */}
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('fields.confirmPassword.label')}</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={isTypePassword ? 'password' : 'text'}
                          placeholder={t('fields.confirmPassword.placeholder')}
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

              {/* Signup Button */}
              <Button type="submit" loading={loading} className="w-full cursor-pointer">
                {t('signup_button')}
              </Button>

              {/* Login Link */}
              <div className='text-center'>
                <p>{t('already_have_account')} <Link href={STOREFRONT_LOGIN_ROUTE} className='text-primary'>{t('login')}</Link></p>
              </div>

            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  )
}

export default Signup