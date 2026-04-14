import { Button } from '@/components/ui/button'
import { useTranslations } from 'next-intl'
import React from 'react'

const Home = () => {
  const t = useTranslations('home');
  return (
    <div>
      <h1> {t('welcome')} </h1>
      <Button>Add</Button>
    </div>
  )
}
 
export default Home