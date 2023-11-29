import React, { useEffect, useMemo, useState } from "react";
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
}) => {
  const [chartOptions, setChartOptions] = useState(null);

  useEffect(() => {
    setChartOptions(null);
    if (!!jobCompensationCompareData?.length) {
      const options = constructChartOptions(jobCompensationCompareData, config);
      console.log('options',options)
      setChartOptions(options);
    }
  }, [config, filters, jobCompensationCompareData]);

  return (
    <JobCompensationCompareContainer>
      <HeaderContainer>
        {config?.showTitle && <Title text={getTitle(config, filters)} />}
        {!!chartOptions && (
          <SubText>
            Job compensation variations across {ENTITY_PLURAL[filters.entity]},
            revealing salary trends and potential inequalities.
          </SubText>
        )}
      </HeaderContainer>
      {!chartOptions && (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
      {!!chartOptions && (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
      {!!chartOptions && (
        <LegendsContainer>
          {config?.dataColumns.map(({ name, color }) => (
            <span className="legend-div">
              <span
                style={{ backgroundColor: color }}
                className="legend-color-span"
              ></span>
              <span
                className="legend-text"
                style={{
                  marginLeft: "0.5rem",
                  color: "var(--gray-600, #475467)",
                  fontSize: "1rem",
                  fontStyle: "normal",
                  fontWeight: "400",
                }}
              >
                {name}
              </span>
            </span>
          ))}
        </LegendsContainer>
      )}
    </JobCompensationCompareContainer>
  );
};

export default JobCompensationCompareWidget;
