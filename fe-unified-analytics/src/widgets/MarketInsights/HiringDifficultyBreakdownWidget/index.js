import React, { useMemo } from "react";

import {
  HiringDifficultyBreakdownWidgetContainer,
  Header,
  StatsContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import StatsCard from "../../../components/common/StatsCard";

import { parseData } from "./helpers";
import EmptyText from "../../../components/common/EmptyText";

const HiringDifficultyBreakdownWidget = ({ data, config, uiConfig }) => {
  const breakdownData = useMemo(() => {
    return parseData(data, config);
  }, [data, config]);

  const orientation = config?.orientation || "horizontal";

  return (
    <HiringDifficultyBreakdownWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!data?.length ? (
        <StatsContainer orientation={orientation}>
          {!!breakdownData?.length &&
            breakdownData.map((item, index) => (
              <StatsCard
                icon={item.icon}
                title={item.title}
                value={item.value}
                description={item.description}
                key={index}
              />
            ))}
        </StatsContainer>
      ) : (
        <EmptyText
          text="No data available"
          style={{
            color: "var(--Plain-Gray-400, #9FA6B2)",
            textAlign: "center",
            fontSize: "0.9rem",
            fontWeight: 500,
            position: "absolute",
            top: "50%",
            width: "-webkit-fill-available",
          }}
        />
      )}
    </HiringDifficultyBreakdownWidgetContainer>
  );
};

export default HiringDifficultyBreakdownWidget;
