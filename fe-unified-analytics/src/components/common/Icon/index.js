import React from 'react';

import * as icons from '../../../assets/icons';

const Icon = ({ name, ...props }) => {
    return (
        <img src={icons[name]} {...props} alt={name} />
    );
}

export default Icon;