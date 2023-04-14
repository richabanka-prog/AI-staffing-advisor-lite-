import React from 'react';

import { SubheaderContainer, TextContainer, DatepickerContainer } from './styles';
import { wave } from '../../assets/icons';

import { Datepicker } from '../common';

const Subheader = () => {
    return (
        <SubheaderContainer>
            <TextContainer>
                <span><strong>Welcome,</strong>&nbsp;Akash&nbsp;<img src={wave} alt="wave" /></span>
                <p>Track, manage and forecast your jobs performance etc</p>
            </TextContainer>
            <DatepickerContainer>
                <Datepicker />
            </DatepickerContainer>
        </SubheaderContainer>
    );
}

export default Subheader;