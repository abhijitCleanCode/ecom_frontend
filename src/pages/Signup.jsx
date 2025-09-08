import React from 'react'
import FormSignUp from '@/components/signup/FormSignUp'

const Signup = () => {
  return (
    <main className="sm:px-16 px-6 sm:py-16 py-10 flex bg-auth-img bg-cover bg-no-repeat bg-center">
      <section className="size-full glassmorphism flex justify-center items-center px-6">
        <FormSignUp />
      </section>
    </main>
  )
}

export default Signup