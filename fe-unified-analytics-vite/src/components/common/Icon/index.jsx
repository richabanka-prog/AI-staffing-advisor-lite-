import React from 'react';

import { CLOUDFRONT_URL } from "../../../constants/Environment"

const Icon = ({ name, type = "svg", ...props }) => {
    if (!name) return null

    return (
        <img src={`${CLOUDFRONT_URL}/icons/${name}.${type}`} {...props} alt={name} />
    );
}

export default Icon;