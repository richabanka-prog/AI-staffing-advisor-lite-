import React, { useMemo } from "react";
import Highcharts from "highcharts/highstock";
import HighchartsReact from "highcharts-react-official";

import {
  JobCompensationCompareContainer,
  HeaderContainer,
  EmptyContainer,
  LegendsContainer,
  SubText,
} from "./styles";
import { constructChartOptions, ENTITY_PLURAL } from "./helpers";

import Title from "../../components/common/Title";
import EmptyText from "../../components/common/EmptyText";
import { DEVICE_SIZES_PX } from "../../constants/AppConstants";
import { chunkArray } from "../../utils/helpers";

const getTitle = (config, filters) => {
  let title = config.title;
  if (title.includes("$$")) {
    const count = title.charAt(title.indexOf("$$") + 2);
    title = title.replace(`$$${count}`, filters?.entity);
  }
  return title;
};

const JobCompensationCompareWidget = ({
  data: jobCompensationCompareData,
  config,
  filters,
  uiConfig,
}) => {
  const chartOptions = useMemo(() => {
    if (!!jobCompensationCompareData?.length) {
      const options = constructChartOptions(
        jobCompensationCompareData,
        config,
        uiConfig
      );
      return options;
    }
    return null;
  }, [config, jobCompensationCompareData, uiConfig]);

  return (
    <JobCompensationCompareContainer>
      <HeaderContainer>
        {config?.showTitle && <Title text={getTitle(config, filters)} />}
        {!!chartOptions && (
          <SubText screenWidth={uiConfig?.width}>
            {uiConfig?.width <= DEVICE_SIZES_PX.MOBILE
              ? "Job quality across categories, revealing potential inequalities"
              : `Job compensation variations across ${
                  ENTITY_PLURAL[filters.entity]
                },
            revealing salary trends and potential inequalities.`}
          </SubText>
        )}
      </HeaderContainer>
      {!chartOptions && (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
      {!!chartOptions && (
        <HighchartsReact
          highcharts={Highcharts}
          options={chartOptions}
          immutable
        />
      )}
      {!!chartOptions && (
        <LegendsContainer screenWidth={uiConfig?.width}>
          {chunkArray(config?.dataColumns, 2).map((row, rowIndex) => (
            <div key={rowIndex} className="legend-row">
              {row.map(({ name, color }) => (
                <span className="legend-div" key={name}>
                  <span
                    style={{ backgroundColor: color }}
                    className="legend-color-span"
                  ></span>
                  <span className="legend-text">{name}</span>
                </span>
              ))}
            </div>
          ))}
        </LegendsContainer>
      )}
    </JobCompensationCompareContainer>
  );
};

export default JobCompensationCompareWidget;
