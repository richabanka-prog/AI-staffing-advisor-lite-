import React from "react";
import ProgressBar from "../ProgressBar";

import {
  LabelContainer,
  LabelText,
  LabelTextContainer,
  ProgressBarContainer,
  ProgressBarListContainer,
  StatContainer,
} from "./styles";
import Icon from "../Icon";

const ProgressiveDataGrid = ({ data, color }) => {
  return (
    <ProgressBarListContainer>
      {!!data?.length &&
        data.map((dataObj) => {
          return (
            <StatContainer key={JSON.stringify(dataObj)}>
              <LabelContainer>
                {dataObj?.rowData?.map((row) => {
                  return (
                    <LabelTextContainer key={JSON.stringify(row)} style={{ width: row.width }}>
                      <LabelContainer
                        style={{
                          justifyContent: row.textAlign === "right" ? "flex-end" : "flex-start",
                        }}
                      >
                        {row?.diffIcon && <Icon name={row.diffIcon} height="5" width="10" />}
                        <LabelText
                          className="LabelText"
                          style={{ textAlign: row?.textAlign || "left" }}
                        >
                          {row?.description || ""}
                        </LabelText>
                      </LabelContainer>
                    </LabelTextContainer>
                  );
                })}
              </LabelContainer>
              <ProgressBarContainer>
                <ProgressBar
                  value={dataObj.progressValue}
                  color={color}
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
              </ProgressBarContainer>
            </StatContainer>
          );
        })}
    </ProgressBarListContainer>
  );
};

export default ProgressiveDataGrid;
