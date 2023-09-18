import React from "react";

import {
  SubheaderContainer,
  TextContainer,
  DatepickerContainer,
} from "./styles";
// import { wave } from "../../assets/icons";

import { Datepicker } from "../common";
import Icon from "../common/Icon"

const Subheader = ({ name, selectedDate, onDateChange }) => {
  if (!name) {
    return null;
  }

  return (
    <SubheaderContainer>
      <TextContainer>
        <span>
          <strong>Welcome,</strong>&nbsp;{name}&nbsp;
          {/* <img src={wave} alt="wave" height="24" width="24" /> */}
          <Icon name="wave" height="24" width="24" />
        </span>
        <p>Track, manage and forecast your campaign performance</p>
      </TextContainer>
      <DatepickerContainer>
        <Datepicker selected={selectedDate} onChange={onDateChange} />
      </DatepickerContainer>
    </SubheaderContainer>
  );
};

export default Subheader;
