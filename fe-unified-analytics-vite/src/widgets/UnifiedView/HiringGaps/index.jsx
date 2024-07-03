
import React, { useState } from "react";
import Title from "../../../components/common/Title";

import {
  HiringGapsContainer,
  EntityHeading,
  EntityCount,
  BottomText,
  ProgressBar,
} from "./styles";

const TITLE_STYLE = {
  margin: 0,
  color: "#252f3f",
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "30px",
  marginBottom: "2rem",
};

const HiringGaps = ({ data, config, uiConfig }) => {
  const [selection, setSelection] = useState(null);

  return (
    <HiringGapsContainer>
      {!!config?.showTitle && (
        <Title text={config?.title || ""} styles={TITLE_STYLE} />
      )}
      <EntityHeading>{config?.firstEntityName}</EntityHeading>
      <EntityCount>{data.unprocessedApplicationCount}</EntityCount>
      <ProgressBar value={20} max={100} />
      <EntityHeading>{config?.secondEntityName}</EntityHeading>
      <EntityCount>
        {`${data.currency}${data.unprocessedApplicationCount}`}
      </EntityCount>
      <BottomText>{config?.bottomText}</BottomText>
    </HiringGapsContainer>
  );
};

export default HiringGaps;
