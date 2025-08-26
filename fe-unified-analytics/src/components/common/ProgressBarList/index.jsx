import React from "react";
import ProgressBar from "../ProgressBar";

import {
  LabelContainer,
  LabelText,
  ProgressBarListContainer,
  StatContainer,
} from "./styles";

const ProgressBarList = ({ data, onSearchTableTextChange, setShouldScrollToTable }) => {
  const handleStatContainerClick = (name) => {
    onSearchTableTextChange(name);
    if (setShouldScrollToTable) {
      setShouldScrollToTable(true); // Only set scroll when clicked from StatContainer
    }
  };

  return (
    <ProgressBarListContainer>
      {data.map((dataObj) => (
        <StatContainer key={dataObj.name} onClick={() => handleStatContainerClick(dataObj.name)}>
          <LabelContainer>
            <LabelText>{dataObj.name}</LabelText>
            <LabelText>{dataObj.displayValue || dataObj.value}</LabelText>
          </LabelContainer>
          <ProgressBar
            value={dataObj.value}
            color={!!dataObj?.color ? dataObj.color : "#6E78D9"}
          />
        </StatContainer>
      ))}
    </ProgressBarListContainer>
  );
};

export default ProgressBarList;
