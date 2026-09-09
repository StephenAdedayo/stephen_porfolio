import { assets, infoList, toolsData } from '@/assets/assets'
import { motion } from 'motion/react'
import Image from 'next/image'
import React from 'react'


type list = {
    icon : string,
    iconDark : string,
    title : string,
    description : string
}

const About = ({isDarkMode} : {isDarkMode : boolean}) => {


   
  return (
    <motion.div 
    initial={{opacity :0 }}
    whileInView={{opacity : 1}}
    transition={ {duration :1} }
    id='about' className='w-full px-[12%] py-10 scroll-mt-20'>
      <motion.h4
          initial={{opacity :0, y:-20 }}
    whileInView={{opacity : 1, y:0}}
    transition={ {duration :0.5, delay:0.5} }
       className='text-center mb-2 text-lg font-ovo'>Introduction</motion.h4>
      <motion.h2 
    initial={{opacity :0 }}
    whileInView={{opacity : 1}}
    transition={ {duration :1} }
      className='text-center text-5xl font-ovo'>About me</motion.h2>

      <motion.div 
          initial={{opacity :0 }}
    whileInView={{opacity : 1}}
    transition={ {duration :0.8} }
      className='flex w-full flex-col lg:flex-row items-center lg:items-start gap-20 my-20'>
        <motion.div
            initial={{opacity :0, scale:0.9}}
    whileInView={{opacity : 1, scale : 1}}
    transition={ {duration :0.6} } 
        className='w-64 sm:w-80 rounded-3xl max-w-none'>
          <Image src={assets.user_image} alt='user' className='w-full rounded-3xl'/>
        </motion.div>
        <motion.div
            initial={{opacity :0 }}
    whileInView={{opacity : 1}}
    transition={ {duration :0.6, delay:0.8} }
         className='flex-1'>
          <p className='mb-10 sm:max-w-2xl text-balance w-full font-ovo'>I'm a Full-Stack Software & AI/Automation Engineer with nearly 2 years of experience building scalable web and mobile applications — and a First-Class Computer Science graduate. I specialize in React, Next.js, Node.js, and Django, and I recently expanded into AI integration and workflow automation using tools like the Google Gemini API and n8n.</p>

          <motion.ul 
              initial={{opacity :0 }}
    whileInView={{opacity : 1}}
    transition={ {duration :0.8, delay:1} }
          className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 '>
            {infoList.map(({icon, iconDark, title, description} : list, index : number)  => (
                <motion.li 
                whileHover={{scale:1.05}}
                key={index} className='border-[0.5px] border-gray-400 rounded-xl cursor-pointer p-6 hover:bg-lightHover hover:-translate-y-1 duration-500 hover:shadow-black dark:border-white dark:hover:shadow-white dark:hover:bg-darkHover/50'>
                     <Image src={isDarkMode ? iconDark : icon} alt={title} className='w-7 mt-3'/>
                     <h3 className='my-4 font-semibold text-gray-700 dark:text-white'>{title}</h3>
                     <p className='text-gray-600 text-sm dark:text-white/80'>{description}</p>
                </motion.li>
            ))}
          </motion.ul>

          <motion.h4 
              initial={{opacity :0, y:20 }}
    whileInView={{opacity : 1, y:0}}
    transition={ {duration :0.5, delay:1.3} }
          className='my-6 text-gray-700 font-ovo dark:text-white/80'>Tools I use</motion.h4>

          <motion.div 
              initial={{opacity :0 }}
    whileInView={{opacity : 1}}
    transition={ {duration :0.6, delay:1.5} }
          className='flex flex-wrap items-center w-full gap-3 sm:gap-5'>
            {toolsData.map((tool : string, index: number)  => (
                <motion.div key={index} 
                whileHover={{scale:1.1}}
                className='flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500'>
                <Image src={tool} alt='Tool' className='w-5 sm:w-7'/>
                </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default About
