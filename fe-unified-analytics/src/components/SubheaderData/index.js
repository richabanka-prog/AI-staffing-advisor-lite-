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
      {stats.map((statSectionData) => (
        <SubheaderDataContainerDiv>
          {statSectionData.list.map((stat) => (
            <SubheaderDataDiv>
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
