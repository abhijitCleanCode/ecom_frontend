import React from 'react'
import { FormLogin } from '@/components/login'

const Login = () => {
  return (
    <main className="w-full h-screen flex bg-auth-img bg-cover bg-no-repeat bg-center">
      <section className="size-full glassmorphism flex justify-center items-center px-6">
        <FormLogin />
      </section>
    </main>
  )
}

export default Login
