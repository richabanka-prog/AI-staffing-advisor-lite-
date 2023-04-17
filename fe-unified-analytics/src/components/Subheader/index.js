import React from "react";

import {
  SubheaderContainer,
  TextContainer,
  DatepickerContainer,
} from "./styles";
import { wave } from "../../assets/icons";

import { Datepicker } from "../common";

const Subheader = ({ name, onDateChange }) => {
  return (
    <SubheaderContainer>
      <TextContainer>
        <span>
          <strong>Welcome,</strong>&nbsp;{name}&nbsp;
          <img src={wave} alt="wave" height="24" width="24" />
        </span>
        <p>Track, manage and forecast your jobs performance etc</p>
      </TextContainer>
      <DatepickerContainer>
        <Datepicker onChange={onDateChange} />
      </DatepickerContainer>
    </SubheaderContainer>
  );
};

export default Subheader;
