import React from 'react';

import {
  MaintenanceContainer,
  LeftPane,
  RightPane,
  AlertMessage,
  Title,
  SubTitle
} from './styles';
import maintenance from "../../assets/icons/maintenance.svg"

const ALERT_MESSSAGE = "woof!"
const TITLE = "We're undergoing a bit of scheduled maintenance"
const SUBTITLE = "Sorry for the inconvenience but we’re performing some maintenance at the moment."

const Maintenance = () => {
  return (
    <MaintenanceContainer>
      <LeftPane>
        <img src={maintenance} alt="maintenance image" />
      </LeftPane>
      <RightPane>
        <AlertMessage>{ALERT_MESSSAGE}</AlertMessage>
        <Title>{TITLE}</Title>
        <SubTitle>{SUBTITLE}</SubTitle>
      </RightPane>
    </MaintenanceContainer>
  );
}

export default Maintenance;
