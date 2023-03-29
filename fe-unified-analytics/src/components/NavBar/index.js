import React, { useState } from 'react';
import { FaBars } from 'react-icons/fa';

import { analytics } from '../../assets/logos';

import {
    NavBarContainer, LogoContainer, FilterContainer, ProfileContainer, ProfileLogoContainer
} from './styles';

import { Dropdown } from '../common';

const COMPANIES = [
    { id: 1, value: 'All Instances' }
];

const CLIENTS = [
    { id: 1, value: 'All Clients' }
]

const NavBar = ({ onMenuClick }) => {
    const [companyFilter, setCompanyFilter] = useState(COMPANIES[0]);
    const [clientFilter, setClientFilter] = useState(CLIENTS[0]);

    return (
        <NavBarContainer>
            <LogoContainer>
                <FaBars onClick={onMenuClick} />
                <img src={analytics} alt="logo" />
            </LogoContainer>
            <FilterContainer>
                <Dropdown
                    options={COMPANIES}
                    selected={companyFilter}
                    onChange={(option) => setCompanyFilter(option)}
                    className="NavBar__company-filter"
                />
                /
                <Dropdown
                    options={CLIENTS}
                    selected={clientFilter}
                    onChange={(option) => setClientFilter(option)}
                    className="NavBar__client-filter"
                />
            </FilterContainer>
            <ProfileContainer>
                <ProfileLogoContainer>
                    JJ
                </ProfileLogoContainer>
            </ProfileContainer>
        </NavBarContainer>
    );
}

export default NavBar;
