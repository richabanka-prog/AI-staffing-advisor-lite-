import React from "react";

import {
  SubheaderContainer,
  TextContainer,
  DatepickerContainer,
} from "./styles";

import Datepicker from "../common/Datepicker";
import Icon from "../common/Icon"
import Button from "../common/Button"

const SUBTITLE = "Track, manage and forecast your campaign performanc"
const Subheader = ({
  name,
  selectedDate,
  datePickerDisabled = false,
  onDateChange,
  onSaveChanges,
  onSaveAsNew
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
        <p>{SUBTITLE}</p>
      </TextContainer>
      <DatepickerContainer>
        <Button text="Save changes" className="Subheader__button" onClick={onSaveChanges} />
        <Button text="Save as new" className="Subheader__button" onClick={onSaveAsNew} />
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
