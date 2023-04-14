import React from 'react';

import { SubheaderContainer, TextContainer, DatepickerContainer } from './styles';
import { wave } from '../../assets/icons';

import { Datepicker } from '../common';
import { onDateFilterChange } from '../../Filters';

const Subheader = ({ name }) => {
    const d = new Date();
    const firstDayOfMonth = new Date(d.getFullYear(), d.getMonth(), 1);
    const lastDayOfMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0);

    return (
        <SubheaderContainer>
            <TextContainer>
                <span><strong>Welcome,</strong>&nbsp;{name}&nbsp;<img src={wave} alt="wave" /></span>
                <p>Track, manage and forecast your jobs performance etc</p>
            </TextContainer>
            <DatepickerContainer>
                <Datepicker selected={[firstDayOfMonth, lastDayOfMonth]} onChange={onDateFilterChange} />
            </DatepickerContainer>
        </SubheaderContainer>
    );
}

export default Subheader;