import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HC_rounded from "highcharts-rounded-corners";

import {
  CompareContainer,
  TextContainer,
  HeaderContainer,
  Link,
  EmptyContainer,
  Text,
  Label,
  Filters,
  Legend,
  CompareinnerContainer,
} from "./styles";
import { constructChart } from "./helpers";

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";
import EmptyText from "../../components/common/EmptyText";

import { DASHBOARD_MAP } from "../../constants/AppConstants";

HC_rounded(Highcharts);

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  width: "100%",
};

const getLegendOption = (option) => {
  const [legend1, legend2] = option.split("vs");
  return (
    <Legend>
      <div>
        <span className="l1" />
        {legend1}
      </div>
      <span>vs</span>
      <div>
        <span className="l2" />
        {legend2}
      </div>
    </Legend>
  );
};

const getLegend = (key1, key2) => {
  return (
    <Legend space="wide">
      <div>
        <span className="l1" />
        {key1}
      </div>
      <div>
        <span className="l2" />
        {key2}
      </div>
    </Legend>
  );
}

const CompareWidget = ({ data, config, filters, onViewMore }) => {
  const [compareOption, setCompareOption] = useState(null);
  const [isRatioChecked, toggleRatio] = useState(false);

  const chartOptions = useMemo(() => {
    if (!!data?.length && !!config) {
      let displayKey1, displayKey2, valueKey1, valueKey2;
      if (config.optionSelection) {
        if (!!compareOption) {
          [displayKey1, displayKey2] = compareOption.display.split(" vs ");
          [valueKey1, valueKey2] = compareOption.keys;
        }
      } else {
        displayKey1 = filters?.custom?.[0].name;
        displayKey2 = filters?.custom?.[1].name;
        valueKey1 = filters?.custom?.[0].titleTargetKey
        valueKey2 = filters?.custom?.[1].titleTargetKey
      }
      const isValid = !!displayKey1 && !!displayKey2 && !!valueKey1 && !!valueKey2
      if (isValid) {
        const options = constructChart(
          data,
          displayKey1,
          displayKey2,
          valueKey1,
          valueKey2,
          isRatioChecked,
          config.xAxisKey,
          config.xAxisKeyType,
          config.multiColor,
        );
        return options;
      }
      return null;
    }

    return null;
  }, [data, compareOption, isRatioChecked, config, filters?.custom]);

  const onFilterChange = (option) => {
    setCompareOption(option);
  };

  const ratioText = useMemo(() => {
    if (!!compareOption) {
      const [displayKey1, displayKey2] = compareOption.display.split(" vs ");
      return `Plot ${displayKey1.toLowerCase()}/${displayKey2.toLowerCase()} ratio`;
    }
    return "";
  }, [compareOption]);

  useEffect(() => {
    if (config.options?.length) {
      setCompareOption(config.options[0]);
    }
  }, [config.options]);

  return (
    <CompareContainer>
      <TextContainer>
        <HeaderContainer>
          <CompareinnerContainer>
            <Filters>
              {
                !!config.showTitle && <Title text={config.title} />
              }
              {
                config.optionSelection && (
                  <Dropdown
                    idKey="display"
                    valueKey="display"
                    options={config.options}
                    selected={compareOption}
                    onChange={onFilterChange}
                    displayFormatter={getLegendOption}
                    customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                  />
                )
              }
            </Filters>
            {
              config.plotRatio && (
                <Label>
                  <input
                    type="checkbox"
                    onChange={(e) => toggleRatio(e.target.checked)}
                  />
                  {ratioText}
                </Label>
              )
            }
          </CompareinnerContainer>
          {
            config.viewMore && <Link onClick={() => onViewMore(DASHBOARD_MAP.publisherAnalysis.dashboardKey)}>View more</Link>
          }
          {
            config.legends && getLegend(config.dataConfig[0].title, config.dataConfig[1].title)
          }
        </HeaderContainer>
        {!chartOptions || !data || data.length === 0 ? (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        ) : null}
      </TextContainer>
      {!!chartOptions && (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
    </CompareContainer>
  );
};

export default CompareWidget;
