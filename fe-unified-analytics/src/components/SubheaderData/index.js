import React from "react";
import { getStats } from "./helper";

import {
  SubheaderDataContainer,
  SubheaderDataDiv,
  SubheaderDataLabel,
  SubheaderDataValue,
} from "./styles";

const SubheaderData = ({ lookerFilter, hierarchyData }) => {
  const stats = getStats({ lookerFilter, hierarchyData });

  return (
    <SubheaderDataContainer>
      {stats.map((data) => (
        <SubheaderDataDiv>
          <SubheaderDataLabel>{data.label}</SubheaderDataLabel>
          <SubheaderDataValue>{data.value.toLocaleString()}</SubheaderDataValue>
        </SubheaderDataDiv>
      ))}
    </SubheaderDataContainer>
  );
};

export default SubheaderData;
