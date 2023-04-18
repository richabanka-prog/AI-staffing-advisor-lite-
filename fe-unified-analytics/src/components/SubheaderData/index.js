import React from "react";

import {
  SubheaderDataContainer,
  SubheaderDataDiv,
  SubheaderDataLabel,
  SubheaderDataValue,
} from "./styles";

const QUANT_DATA = [
  {
    label: "Total Clients",
    value: 78,
  },
  {
    label: "Active Clients",
    value: 62,
  },
  {
    label: "Inactive Clients",
    value: 16,
  },
  {
    label: "Campaigns",
    value: 135,
  },
  {
    label: "Job groups",
    value: 324,
  },
  {
    label: "Total Jobs",
    value: 7200,
  },
  {
    label: "Sponsored Jobs",
    value: 6840,
  },
  {
    label: "Publishers",
    value: 24,
  },
];

const SubheaderData = () => {
  return (
    <SubheaderDataContainer>
      {QUANT_DATA.map((data) => (
        <SubheaderDataDiv key={data.label}>
          <SubheaderDataLabel>{data.label}</SubheaderDataLabel>
          <SubheaderDataValue>{data.value.toLocaleString()}</SubheaderDataValue>
        </SubheaderDataDiv>
      ))}
    </SubheaderDataContainer>
  );
};

export default SubheaderData;
