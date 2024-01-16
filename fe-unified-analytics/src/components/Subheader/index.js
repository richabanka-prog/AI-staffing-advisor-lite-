import React from "react";

import {
  SubheaderContainer,
  TextContainer,
  DatepickerContainer,
} from "./styles";

import Datepicker from "../common/Datepicker";
import Icon from "../common/Icon"

const Subheader = ({
  name,
  selectedDate,
  datePickerDisabled = false,
  onDateChange
}) => {
  if (!name) {
    return null;
  }

  return (
    <SubheaderContainer>
      <TextContainer>
        <span>
          <strong>Welcome,</strong>&nbsp;{name}&nbsp;
          <Icon name="wave" height="24" width="24" />
        </span>
        <p>Track, manage and forecast your campaign performance</p>
      </TextContainer>
      <DatepickerContainer>
        <Datepicker
          selected={selectedDate}
          disabled={datePickerDisabled}
          className="MainPage__Datepicker"
          onChange={onDateChange}
        />
      </DatepickerContainer>
    </SubheaderContainer>
  );
};

export default Subheader;
