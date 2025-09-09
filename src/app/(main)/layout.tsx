import React, { ReactNode } from 'react'
import Navbar from '../_components/navbar'
import Footer from '../_components/footer'
import FooterBottom from '../_components/policy'

const LyoutPage = ({children}: {children: ReactNode}) => {
  return (
    <div>
        <Navbar/>
        {children}
        <Footer/>
        <FooterBottom/>
    </div>
  )
}

export default LyoutPage