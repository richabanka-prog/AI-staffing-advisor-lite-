import { useEffect, useMemo, useState, useRef } from "react";

import {
  PieChartWidgetContainer,
  Header,
  HeaderContainer,
  TitleContainer,
  Body,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
  StatContainer,
  StatValue,
  StatLabel,
  Footer,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";
import InfoPopup from "../../../components/common/InfoPopup";
import DetailedInsightsLink from "../../../components/common/DetailedInsightsLink";

import { constructChart, getScore, parseData, getOptionsFromFilters } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const PieChartWidget = ({
  config,
  data,
  filters,
  onFilterChange,
  onDownload,
  onDetailedInisights
}) => {
  const [selection, setSelection] = useState(null);
  const bodyRef = useRef(null);

  const parsedData = parseData({ data, config, selection, filters });
  const isEmptyData = parsedData?.every((item) => !item.value);

  const chartOptions = useMemo(() => {
    return constructChart(parsedData, config);
  }, [data, config, selection]);

  const legends = useMemo(() => {
    if (!parsedData?.length) return [];
    return parsedData
      .filter(item => !!item.value)
      .map((item) => ({
        color: item.color,
        label: item.name,
      }));
  }, [parsedData]);

  const handleFilterChange = (opt, filter) => {
    if (filter?.type !== "trigger") {
      setSelection(sf => ({ ...sf, [filter?.name]: opt }));
    } else if (!!onFilterChange) {
      onFilterChange({
        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      });
      Mixpanel.trackEvent("Pie chart Option selected", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
        [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: opt?.[filter.optionIdKey || "display"],
      });
    }
  };

  let score = null;
  if (config?.scoreKey) {
    score = getScore(data, config);
  }

  useEffect(() => {
    if (!!config && !!filters) {
      if (!!config?.filters?.length) {
        let newSelection = null;
        config.filters.forEach(filter => {
          if (filter?.type === "trigger") {
            const triggerFilterOptions = !!filter?.getOptionsFromFilters ? getOptionsFromFilters({ filters, filter }) : filter?.options
            const selected = triggerFilterOptions?.find(o => o?.key === filters[filter?.name] || o?.display === filters[filter?.name])
            if (!!selected) {
              newSelection = { ...newSelection, [filter?.name]: selected }
            }
          }
        })
        setSelection(sf => ({ ...sf, ...newSelection }));
      }
    }
  }, [JSON.stringify(filters), JSON.stringify(config)])

  useEffect(() => {
    if (!!config) {
      const nonTriggerFilters = config?.filters?.filter(f => f?.type !== "trigger")
      nonTriggerFilters?.forEach(f => {
        if (!selection?.[f?.name]) {
          setSelection(sf => ({ ...sf, [f?.name]: f?.options[0] }))
        }
      })
    }
  }, [JSON.stringify(config)])

  const orientation = config?.orientation || "horizontal"

  const justify = useMemo(() => {
    if (orientation != "horizontal") return "center"
    if (!config) return null
    if (!!bodyRef?.current) {
      const { clientWidth } = bodyRef?.current
      const minWidth = (config?.chartWidth || 220) + 100
      return clientWidth > ((config?.chartWidth || 220) * 2) ? "center" : "flex-start"
    }
    return null
  }, [config?.chartWidth, bodyRef?.current])

  console.log({ justify, title: config?.title })

  return (
    <PieChartWidgetContainer isEmpty={!data?.length || !chartOptions || isEmptyData}>
      <Header>
        <HeaderContainer>
          <TitleContainer>
            {!!config?.showTitle && <Title text={config?.title || ""} />}
            {
              !!config?.infoText && (
                <InfoPopup text={config?.infoText || ""} />
              )
            }
          </TitleContainer>
          {
            !!config?.filters?.length && config.filters.map((filter) => (
              <Dropdown
                key={filter?.name}
                options={filter?.options || getOptionsFromFilters({ filters, filter })}
                idKey={filter?.optionIdKey || "display"}
                valueKey={filter?.optionValueKey || "display"}
                selected={selection?.[filter?.name]}
                onChange={(opt) => handleFilterChange(opt, filter)}
              />
            ))
          }
        </HeaderContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body orientation={orientation} ref={bodyRef} justify={justify}>
        {
          (!!config?.showStat && !!data?.length) && (
            <StatContainer>
              <StatValue>{config?.scoreKey ? score?.value : ""}</StatValue>
              <StatLabel>{config?.statLabel}</StatLabel>
            </StatContainer>
          )
        }
        {
          (!!chartOptions && !!data?.length && !isEmptyData && !!justify) && (
            <>
              <ChartContainer>
                <Chart options={chartOptions} />
              </ChartContainer>
              <LegendsContainer orientation={orientation} length={legends?.length}>
                {!!legends?.length &&
                  legends.map((legend) => (
                    <Legend key={legend.label}>
                      <Marker color={legend.color} />
                      <Label>{legend.label}</Label>
                    </Legend>
                  ))}
              </LegendsContainer>
            </>
          )
        }
        {
          (!data?.length || !chartOptions || isEmptyData) && (
            <WidgetEmptyState />
          )
        }
      </Body>
      <Footer>
        {
          !!config?.viewMore && !!chartOptions && !!data?.length && (
            <DetailedInsightsLink
              disabled={!!filters?.isViewMoreDisabled}
              disabledText={config?.viewMoreDisabledText || ""}
              onClick={() => {
                if (!filters?.isViewMoreDisabled) {
                  onDetailedInisights();
                }
              }}
            />
          )
        }
      </Footer>
    </PieChartWidgetContainer>
  );
};

export default PieChartWidget;
