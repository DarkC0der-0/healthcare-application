"use client"

import { LoginForm } from "@/components/login-form"
import Link from "next/link"
import { AppProviders } from "@/components/app-providers"
import { motion } from "framer-motion"
import { fadeIn, slideIn, staggerContainer, drawPath } from "@/utils/animation-utils"
import Healthcare3DScene from "@/components/healthcare-3d-scene"

export default function LoginPage() {
  return (
    <AppProviders>
      <motion.div 
        className="flex min-h-screen"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div 
          className="hidden md:flex md:w-1/2 bg-gradient-to-b from-cyan-600 to-cyan-700 flex-col items-center justify-center p-0 relative overflow-hidden"
          variants={slideIn('left')}
        >
          <div className="absolute inset-0 w-full h-full">
            <Healthcare3DScene />
          </div>
          
          <motion.div 
            className="max-w-md z-20 p-8 bg-white/20 backdrop-blur-md rounded-lg absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 shadow-xl border border-white/10"
            variants={staggerContainer}
          >
            <motion.h1 
              className="text-3xl font-bold text-white"
              variants={fadeIn}
              custom={0.6}
            >
              Healthcare Appointment Booking
            </motion.h1>
            
            <motion.p 
              className="text-white/90 mt-4"
              variants={fadeIn}
              custom={0.8}
            >
              Connect with healthcare professionals and manage your appointments with ease.
            </motion.p>
            
            <motion.div
              className="mt-8 flex gap-2"
              variants={staggerContainer}
              custom={1}
            >
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  className="h-2 w-2 rounded-full bg-white/70"
                  initial={{ scale: 0.8, opacity: 0.5 }}
                  animate={{ 
                    scale: [0.8, 1.2, 0.8], 
                    opacity: [0.5, 1, 0.5] 
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: i * 0.2 
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="w-full md:w-1/2 flex items-center justify-center p-8"
          variants={slideIn('right')}
        >
          <motion.div 
            className="w-full max-w-md"
            variants={staggerContainer}
          >
            <motion.div 
              className="text-center mb-8"
              variants={fadeIn}
            >
              <motion.div 
                className="flex justify-center mb-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div 
                  className="bg-cyan-600 p-3 rounded-full"
                  initial={{ rotate: -10, scale: 0.9 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <motion.svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    fill="white" 
                    className="w-8 h-8"
                    variants={drawPath}
                  >
                    <path d="M11.25 4.533A9.707 9.707 0 0 0 6 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v14.25a.75.75 0 0 0 1 .707A8.237 8.237 0 0 1 6 18.75c1.995 0 3.823.707 5.25 1.886V4.533ZM12.75 20.636A8.214 8.214 0 0 1 18 18.75c.966 0 1.89.166 2.75.47a.75.75 0 0 0 1-.708V4.262a.75.75 0 0 0-.5-.707A9.735 9.735 0 0 0 18 3a9.707 9.707 0 0 0-5.25 1.533v16.103Z" />
                  </motion.svg>
                </motion.div>
              </motion.div>
              
              <motion.h2 
                className="text-2xl font-bold"
                variants={fadeIn}
                custom={0.3}
              >
                Welcome back
              </motion.h2>
              
              <motion.p 
                className="text-gray-500 mt-2"
                variants={fadeIn}
                custom={0.4}
              >
                Sign in to your account
              </motion.p>
            </motion.div>
            
            <motion.div
              variants={fadeIn}
              custom={0.5}
            >
              <LoginForm />
            </motion.div>
            
            <motion.div 
              className="mt-8 text-center"
              variants={fadeIn}
              custom={0.7}
            >
              <p className="text-gray-500">
                Don&apos;t have an account?{" "}
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block"
                >
                  <Link href="/register" className="text-cyan-600 hover:underline">
                    Register
                  </Link>
                </motion.span>
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </AppProviders>
  )
}
