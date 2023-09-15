import { createGlobalStyle } from "styled-components";

// import SFUltraLight from "../assets/fonts/SF_ultralight.woff";
// import SFThin from "../assets/fonts/SF_thin.woff";
// import SFRegular from "../assets/fonts/SF_regular.woff";
// import SFMedium from "../assets/fonts/SF_medium.woff";
// import SFSemibold from "../assets/fonts/SF_semibold.woff";
// import SFBold from "../assets/fonts/SF_bold.woff";

export const FontStyles = createGlobalStyle`
  /** Ultra Light */
  /* @font-face {
    font-family: 'San Francisco';
    font-weight: 100;
    src: url(${SFUltraLight}) format('woff');
  } */

  /** Thin */
  /* @font-face {
    font-family: 'San Francisco';
    font-weight: 200;
    src: url(${SFThin}) format('woff');
  } */

  /** Regular */
  @font-face {
    font-family: 'San Francisco';
    font-weight: 400;
    src: url("https://dc17ar3dqz47b.cloudfront.net/fonts/SF_regular.woff") format('woff');
  }

  /** Medium */
  @font-face {
    font-family: 'San Francisco';
    font-weight: 500;
    src: url("https://dc17ar3dqz47b.cloudfront.net/fonts/SF_medium.woff") format('woff');
  }

  /** Semi Bold */
  @font-face {
    font-family: 'San Francisco';
    font-weight: 600;
    src: url("https://dc17ar3dqz47b.cloudfront.net/fonts/SFSemibold.woff") format('woff');
  }

  /** Bold */
  /* @font-face {
    font-family: 'San Francisco';
    font-weight: 700;
    src: url(${SFBold}) format('woff');
  } */
`;

export const GlobalStyle = createGlobalStyle`
  *, *:before, *:after {
      margin: 0;
      padding: 0;
      outline: 0;
      box-sizing: border-box;
  }
  body {
    font-family: 'San Francisco';
    /* font-family: 'San Francisco', Helvetica, Sans-Serif; */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: #FFFFFF;
    overflow: hidden;
  }
  button {
    font-family: inherit;
  }
`;
