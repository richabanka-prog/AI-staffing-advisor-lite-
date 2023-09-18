import React from 'react';

const Logo = ({ name, ...props }) => {
  return (
    <img src={`https://dc17ar3dqz47b.cloudfront.net/logos/${name}.svg`} {...props} alt={name} />
  );
}

export default Logo;