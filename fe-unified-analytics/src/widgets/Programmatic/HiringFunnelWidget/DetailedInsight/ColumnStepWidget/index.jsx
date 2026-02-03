import React, { useMemo } from "react";
import { constructColumnStep, parseTimeData } from "./helpers";
import { Body, ColumnStepWidgetContainer, Header } from "./styles";
import Title from "../../../../../components/common/Title";
import Chart from "../../../../../components/common/Chart";

const ColumnStepWidget = ({ data, config, uiConfig }) => {
  const columnStepData = useMemo(() => {
    if (!!data?.length && !!config) {
      const columnStepOptions = constructColumnStep(data, config, uiConfig);
      const columnStepData = parseTimeData(data, config);

      return {
        options: columnStepOptions,
        data: columnStepData,
      };
    }
    return null;
  }, [data, config, uiConfig]);

  return (
    <ColumnStepWidgetContainer isWidgetCombined={config?.isWidgetCombined}>
      {!!columnStepData?.options && (
        <>
          <Header>
            <Title text={config?.title} />
          </Header>
          <Body>
            {!!columnStepData?.options && (
              <Chart options={columnStepData.options} />
            )}
          </Body>
        </>
      )}
    </ColumnStepWidgetContainer>
  );
};

export default ColumnStepWidget;
