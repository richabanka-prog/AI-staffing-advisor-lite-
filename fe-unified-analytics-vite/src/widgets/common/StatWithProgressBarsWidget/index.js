import React, { useState } from "react";

import {
  StatWithProgressBarsWidgetContainer,
  EntityHeading,
  EntityCount,
  HeaderContainer,
  Link,
} from "./styles";

import DetailedInsights from "../../../components/common/DetailedInsights";
import Dropdown from "../../../components/common/Dropdown";
import Title from "../../../components/common/Title";
import ProgressBarList from "../../../components/common/ProgressBarList";

const PROGRESS_BAR_DATA = [
  {
    name: "Trucking",
    value: 32,
  },
  {
    name: "Nursing",
    value: 28,
  },
  {
    name: "Front Office",
    value: 18,
  },
  {
    name: "Drivers",
    value: 7,
  },
];

const TITLE_STYLE = {
  margin: 0,
  color: "#252f3f",
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "30px",
};

const StatWithProgressBarsWidget = ({ data, config, uiConfig }) => {
  const [selection, setSelection] = useState(null);

  return (
    <StatWithProgressBarsWidgetContainer>
      <HeaderContainer>
        {!!config?.showTitle && <Title text={config?.title || ""} styles={TITLE_STYLE} />}
        {!!config?.optionSelection && (
          <Dropdown
            options={config?.options || []}
            idKey="name"
            valueKey="name"
            selected={selection}
            onChange={setSelection}
            customOptionsContainerStyle={{ width: "100%" }}
          />
        )}
      </HeaderContainer>
      <EntityCount>{data.categoriesWithHigherRiskCount}</EntityCount>
      <EntityHeading>{config?.entityName}</EntityHeading>
      <ProgressBarList data={PROGRESS_BAR_DATA} />
      <Link onClick={() => { }}>
        <DetailedInsights />
      </Link>
    </StatWithProgressBarsWidgetContainer>
  );
};

export default StatWithProgressBarsWidget;
