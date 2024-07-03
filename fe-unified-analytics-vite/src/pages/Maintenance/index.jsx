import React from 'react';

import {
  MaintenanceContainer,
  LeftPane,
  RightPane,
  AlertMessage,
  Title,
  SubTitle
} from './styles';
// import maintenance from "../../assets/icons/maintenance.svg"
import Icon from '../../components/common/Icon';

const ALERT_MESSSAGE = "woof!"
const TITLE = "Scheduled Maintenance in Progress"
const SUBTITLE = "We're busy sprucing things up to bring you an even better experience. Thank you for your patience! We'll be back shortly."

const Maintenance = () => {
  return (
    <MaintenanceContainer>
      <LeftPane>
        {/* <img src={maintenance} alt="maintenance image" /> */}
        <Icon name="cpa" />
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
