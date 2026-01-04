import React from 'react'
import * as motion from "framer-motion/client"
import Image from 'next/image'
import whoWeServeImg from "@/public/images/blogs.png"



const Header = () => {
  return (
     <div className="max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7 }}
            >
              <Image 
                src={whoWeServeImg} 
                alt="Operating Room Solutions" 
                className="w-full rounded-lg shadow-md"
                priority={true}
              />
            </motion.div>
        
     </div>
  )
}

export default Header