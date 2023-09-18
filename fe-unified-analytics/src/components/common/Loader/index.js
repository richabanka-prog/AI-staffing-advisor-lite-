import React, { useMemo } from 'react';
// import { loader } from '../../../assets/icons';
import Icon from "../Icon"

const Loader = ({ size = 'small' }) => {
    const pixelCount = useMemo(() => {
        switch (size) {
            case 'small':
                return '50'
            case 'medium':
                return '100'
            case 'large':
                return '150'
            default:
                return '50'
        }
    }, [size]);

    return (
        // <img src={loader} height={pixelCount} width={pixelCount} alt="loader" />
        <Icon name="loader" height={pixelCount} width={pixelCount} alt="loader" />
    );
}

export default Loader;