import React from 'react';

import { BulletContainer } from './styles';

const Bullet = ({ type }) => {
    return (
        <BulletContainer type={type} />
    );
}
 
export default Bullet;