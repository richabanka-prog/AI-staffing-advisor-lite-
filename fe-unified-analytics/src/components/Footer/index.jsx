import React from 'react'
import { FooterContainer } from './styles'

const Footer = () => {
   const currentYear = new Date().getFullYear();
  return (
    <FooterContainer>
        <div>
            <p>Copyright {currentYear} All rights reserved</p>
        </div>
        <div>
            <p>Privacy Policy</p>
        </div>
        
    </FooterContainer>
  )
}

export default Footer