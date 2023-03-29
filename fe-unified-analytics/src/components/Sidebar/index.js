import React from 'react';

import { dashboard, report, users } from '../../assets/icons';

import { SidebarContainer, NavButton } from './styles';

const Sidebar = () => {
    return (
        <SidebarContainer>
            <NavButton active>
                {" "}
                <img src={dashboard} alt="dashboard" />
            </NavButton>
            <NavButton>
                <img src={report} alt="report" />
            </NavButton>
            <NavButton>
                <img src={users} alt="users" />
            </NavButton>
        </SidebarContainer>
    );
}

export default Sidebar;
