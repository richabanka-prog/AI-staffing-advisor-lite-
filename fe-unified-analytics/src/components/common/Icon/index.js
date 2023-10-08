import React from 'react';

import { UNIFIED_ANALYTICS_CLOUDFRONT_URL } from "../../../constants/ApiRoutes"

const Icon = ({ name, ...props }) => {
    return (
        <img src={`${UNIFIED_ANALYTICS_CLOUDFRONT_URL}/icons/${name}.svg`} {...props} alt={name} />
    );
}

export default Icon;