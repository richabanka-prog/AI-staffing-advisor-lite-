import React from "react";
import { getStats } from "./helper";

import {
  SubheaderDataContainer,
  SubheaderDataDiv,
  SubheaderDataLabel,
  SubheaderDataValue,
  SubheaderDataContainerDiv,
} from "./styles";

const SubheaderData = ({ lookerFilter, entityCountData }) => {
  if (!entityCountData) {
    return null;
  }

  const stats = getStats({ lookerFilter, entityCountData });

  return (
    <SubheaderDataContainer>
      {stats.map((statSectionData, index1) => (
        <SubheaderDataContainerDiv key={JSON.stringify(statSectionData)}>
          {statSectionData.list.map((stat, index2) => (
            <SubheaderDataDiv
              key={JSON.stringify(stat)}
              className={index1 === 0 && index2 === 0 ? "first-child" : ""}
            >
              <SubheaderDataLabel>{stat.label}</SubheaderDataLabel>
              <SubheaderDataValue>
                {stat.value.toLocaleString()}
              </SubheaderDataValue>
            </SubheaderDataDiv>
          ))}
        </SubheaderDataContainerDiv>
      ))}
    </SubheaderDataContainer>
  );
};

export default SubheaderData;
