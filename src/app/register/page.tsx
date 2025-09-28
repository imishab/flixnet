import Image from "next/image"
import { RegisterForm } from "./register-form"

export default function Register() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2 bg-black">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
           <Image src="/images/logo.png" alt="FlixNet Logo" width={80} height={80} className="w-20"/>
            
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <RegisterForm />
          </div>
        </div>
      </div>
      <div className="bg-muted relative hidden lg:block">
        <Image
          src="/images/login2.png"
          alt="Register Background"
          fill
          className="object-cover"
        />
      </div>
    </div>
  )
}
