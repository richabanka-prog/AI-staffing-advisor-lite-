import { createGlobalStyle } from "styled-components";
import styled from "styled-components";

export const FontStyles = createGlobalStyle`
  /** Ultra Light */
  @font-face {
    font-family: 'San Francisco';
    font-weight: 100;
    src: url('https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-ultralight-webfont.woff');
  }

  /** Thin */
  @font-face {
    font-family: 'San Francisco';
    font-weight: 200;
    src: url('https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-thin-webfont.woff');
  }

  /** Regular */
  @font-face {
    font-family: 'San Francisco';
    font-weight: 400;
    src: url('https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-regular-webfont.woff');
  }

  /** Medium */
  @font-face {
    font-family: 'San Francisco';
    font-weight: 500;
    src: url('https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-medium-webfont.woff');
  }

  /** Semi Bold */
  @font-face {
    font-family: 'San Francisco';
    font-weight: 600;
    src: url('https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-semibold-webfont.woff');
  }

  /** Bold */
  @font-face {
    font-family: 'San Francisco';
    font-weight: 700;
    src: url('https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-bold-webfont.woff');
  }
`;


export const GlobalStyle = createGlobalStyle`  
  body {
    font-family: 'San Francisco', sans-serif;
  }
`;

export const Label = styled.div`
    font-weight: 500;
    font-size: 14px;
    color: #6b7280;
  `;
  export const ValueSm = styled.div`
    font-weight: 500;
    font-size: 16px;
    color: #252f3f;
  `;
  export const ValueH5Reg = styled.div`
    font-weight: 400;
    font-size: 24px;
    color: #252f3f;
  `;
  export const ValueH5Bold = styled(ValueH5Reg)`
    font-weight: 600;
  `;
  export const ValueH6 = styled.div`
    font-weight: 600;
    font-size: 20px;
    color: #252f3f;
  `;
  export const Icon = styled.span`
    height: 42px;
    width: 42px;
    background: rgba(0, 184, 201, 0.15);
    border-radius: 6px;
    margin: 24px 18px;
  `;