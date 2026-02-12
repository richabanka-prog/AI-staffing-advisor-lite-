import React from "react";
import ProgressBar from "../ProgressBar";

import {
  LabelContainer,
  LabelText,
  ProgressBarListContainer,
  StatContainer,
} from "./styles";

const ProgressBarList = ({ data }) => {
  return (
    <ProgressBarListContainer>
      {data.map((dataObj) => (
        <StatContainer key={dataObj.name}>
          <LabelContainer>
            <LabelText>{dataObj.name}</LabelText>
            <LabelText>{dataObj.displayValue || dataObj.value}</LabelText>
          </LabelContainer>
          <ProgressBar
            value={dataObj.value}
            color={!!dataObj?.color ? dataObj.color : "#6E78D9"}
            progressBarStyle={{
              height: "2.1px",
              borderRadius: "0",
            }}
            baseBarStyle={{
              height: "2px",
              borderRadius: "0",
              backgroundColor: "#F1F1F1",
            }}
          />
        </StatContainer>
      ))}
    </ProgressBarListContainer>
  );
};

export default ProgressBarList;
