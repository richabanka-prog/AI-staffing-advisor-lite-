import React from 'react';

import { SubheaderContainer } from './styles';
import { wave } from '../../assets/icons';

const Subheader = () => {
    return (
        <SubheaderContainer>
            <span><strong>Welcome,</strong>&nbsp;Akash&nbsp;<img src={wave} /></span>
            <p>Track, manage and forecast your jobs performance etc</p>
        </SubheaderContainer>
    );
}

export default Subheader;