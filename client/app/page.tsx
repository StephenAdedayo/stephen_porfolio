"use client"

import About from "@/components/About"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import Navbar from "@/components/Navbar"
import Services from "@/components/Services"
import Work from "@/components/Work"
import { useEffect, useState } from "react"

const Home = () => {

  const [isDarkMode, setIsDarkMode] = useState<boolean>(false)

  // to detect system preference either dark  || light
  useEffect(() => {
    if(localStorage.theme === "dark" || (!("theme" in localStorage) && window.matchMedia('(prefers-colors-scheme: dark)').matches) ){
      setIsDarkMode(true)
    }else{
      setIsDarkMode(false)
    }
  }, [])

  useEffect(() => {
      if(isDarkMode){
        document.documentElement.classList.add("dark")
        localStorage.theme = "dark"
      }else{
        document.documentElement.classList.remove("dark")
        localStorage.theme = ""
      }
  }, [isDarkMode])

  return (
    <>
    <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}/>
    <Hero isDarkMode={isDarkMode} />
    <About isDarkMode={isDarkMode} />
    <Services isDarkMode={isDarkMode} />
    <Work isDarkMode={isDarkMode} />
    <Contact isDarkMode={isDarkMode} />
    <Footer isDarkMode={isDarkMode} />
    </>
  )
}

export default Home
