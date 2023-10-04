import React from 'react';

// import * as icons from '../../../assets/icons';

const Icon = ({ name, ...props }) => {
    return (
        <img src={`https://dc17ar3dqz47b.cloudfront.net/icons/${name}.svg`} {...props} alt={name} />
    );
}

export default Icon;