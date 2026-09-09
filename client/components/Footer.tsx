import { assets } from "@/assets/assets"
import Image from "next/image"

const Footer = ({isDarkMode} : {isDarkMode : boolean}) => {

    const getFullYear = new Date().getFullYear()

  return ( 
    <div className="mt-20">
        <div className="text-center">
            <Image src={isDarkMode ? assets.logo_dark : assets.logo} alt="" className="w-36 rounded-full mx-auto mb-2" />
       
       <a href="mailto:alustephenadedayo@gmail.com
">
       <div className="w-max flex items-center gap-2 mx-auto">
        <Image src={isDarkMode ? assets.mail_icon_dark : assets.mail_icon} alt="" className="w-6" />
          alustephenadedayo@gmail.com
       </div>
       </a>

        </div>


        <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6">
            <p>© {getFullYear} Stephen. All rights reserved.</p>
            <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">
                <li><a href="https://github.com/StephenAdedayo" target="_blank">Github</a></li>
                <li><a href="https://www.linkedin.com/in/stephen-alu/" target="_blank">LinkedIn</a></li>
                <li><a href="https://www.upwork.com/freelancers/~01bf5998015f323f90" target="_blank">Upwork</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Footer
