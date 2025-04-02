import React from 'react';

import { CLOUDFRONT_URL } from "../../../constants/Environment";

const Logo = ({ name, ...props }) => {
  return (
    <img src={`${CLOUDFRONT_URL}/logos/${name}.svg`} {...props} alt={name} />
  );
}

export default Logo;