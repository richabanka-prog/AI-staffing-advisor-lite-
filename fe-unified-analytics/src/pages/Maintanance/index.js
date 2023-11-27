import React from 'react';

import {
  MaintananceContainer,
  LeftPane,
  RightPane,
  AlertMessage,
  Title,
  SubTitle
} from './styles';
import maintanance from "../../assets/icons/maintenance.svg"

const ALERT_MESSSAGE = "woof!"
const TITLE = "We're undergoing a bit of scheduled maintenance"
const SUBTITLE = "Sorry for the inconvenience but we’re performing some maintenance at the moment."

const Maintanance = () => {
  return (
    <MaintananceContainer>
      <LeftPane>
        <img src={maintanance} alt="maintanance image" />
      </LeftPane>
      <RightPane>
        <AlertMessage>{ALERT_MESSSAGE}</AlertMessage>
        <Title>{TITLE}</Title>
        <SubTitle>{SUBTITLE}</SubTitle>
      </RightPane>
    </MaintananceContainer>
  );
}

export default Maintanance;
