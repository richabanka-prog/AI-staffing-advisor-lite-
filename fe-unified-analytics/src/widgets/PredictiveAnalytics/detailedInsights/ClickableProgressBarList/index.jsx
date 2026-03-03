import React from "react";
import ProgressBar from "../../../../components/common/ProgressBar";

import {
  LabelContainer,
  LabelText,
  ProgressBarListContainer,
  StatContainer,
} from "./styles";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

const ClickableProgressBarList = ({
  data,
  onSearchTableTextChange = () => {},
  setShouldScrollToTable = () => {},
}) => {
  const handleStatContainerClick = (name) => {
    onSearchTableTextChange(name);
    if (setShouldScrollToTable) {
      setShouldScrollToTable(true); // Only set scroll when clicked from StatContainer
    }
  };

  return (
    <ProgressBarListContainer>
      {data.length > 0 ? (
        data.map((dataObj) => (
          <StatContainer
            key={dataObj.name}
            onClick={() => handleStatContainerClick(dataObj.name)}
          >
            <LabelContainer>
              <LabelText>{dataObj.name}</LabelText>
              <LabelText isValue>
                {dataObj.displayValue || dataObj.value}
              </LabelText>
            </LabelContainer>
            <ProgressBar
              value={dataObj.value}
              color={dataObj?.color || "#3D5AFE"}
              baseBarStyle={{
                height: "6px",
                borderRadius: "100px",
                backgroundColor: "#E4E8FF",
              }}
              progressBarStyle={{
                height: "6px",
                borderRadius: "100px",
              }}
            />
          </StatContainer>
        ))
      ) : (
        <EmptyStateWithSVG />
      )}
    </ProgressBarListContainer>
  );
};

export default ClickableProgressBarList;
