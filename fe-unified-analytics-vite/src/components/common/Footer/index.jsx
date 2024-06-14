import React from 'react';

import {
  FooterContainer,
  FooterText
} from "./styles"

const FOOTER_TEXT = "© 2023 Joveo.com | Terms of Service | Privacy Policy"

const Footer = () => {
  return (
    <FooterContainer>
      <FooterText>{FOOTER_TEXT}</FooterText>
    </FooterContainer>
  );
}

export default Footer;
