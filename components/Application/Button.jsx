import React from 'react'
import { Button as ButtonShadcn } from '../ui/button'
import { Spinner } from '../ui/spinner'


const Button = ({children, loading, ...props}) => {
  return (
    <ButtonShadcn disabled={loading} {...props}>
      { loading && <Spinner data-icon="inline-start" />}
      {children}
    </ButtonShadcn>
  )
}

export default Button