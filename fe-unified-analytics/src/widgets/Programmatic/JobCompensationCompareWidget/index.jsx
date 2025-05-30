import React, { useMemo } from "react";
import Highcharts from "highcharts/highstock";
import HighchartsReact from "highcharts-react-official";

import {
  JobCompensationCompareContainer,
  Header,
  TitleContainer,
  Body,
  Footer,
  LegendsContainer,
  SubText,
} from "./styles";
import { constructChartOptions, ENTITY_PLURAL, getTitle } from "./helpers";

import Title from "../../../components/common/Title";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { chunkArray } from "../../../utils/helpers";

const JobCompensationCompareWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onDownload,
}) => {
  const chartOptions = useMemo(() => {
    if (!!data?.length) {
      const options = constructChartOptions({
        data,
        config,
        filters,
        uiConfig
      });
      return options;
    }
    return null;
  }, [config, data, uiConfig, filters?.metric]);

  return (
    <JobCompensationCompareContainer>
      <Header>
        <TitleContainer>
          {
            config?.showTitle && <Title text={getTitle(config, filters)} />
          }
          {
            !!onDownload && <WidgetDownload onDownload={onDownload} />
          }
        </TitleContainer>
        {
          !!chartOptions && (
            <SubText>
              Job compensation variations across {ENTITY_PLURAL[filters.metric]},
              revealing salary trends and potential inequalities.
            </SubText>
          )}
      </Header>
      <Body>
        {
          !chartOptions && <WidgetEmptyState />
        }
        {
          !!chartOptions && (
            <HighchartsReact
              highcharts={Highcharts}
              options={chartOptions}
              immutable
            />
          )
        }
      </Body>
      <Footer>
        {
          !!chartOptions && (
            <LegendsContainer>
              {chunkArray(config?.dataColumns, 2).map((row, rowIndex) => (
                <div key={rowIndex} className="legend-row">
                  {row.map(({ name, color }) => (
                    <span className="legend-div" key={name}>
                      <span
                        style={{ backgroundColor: color }}
                        className="legend-color-span"
                      />
                      <span className="legend-text">{name}</span>
                    </span>
                  ))}
                </div>
              ))}
            </LegendsContainer>
          )
        }
      </Footer>
    </JobCompensationCompareContainer>
  );
};

export default JobCompensationCompareWidget;
