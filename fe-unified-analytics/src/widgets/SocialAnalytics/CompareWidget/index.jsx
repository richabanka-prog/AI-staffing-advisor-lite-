import React, { use, useEffect, useMemo, useState } from "react";

import {
  CompareContainer,
  Header,
  TitleContainer,
  Body,
  Footer,
  Legend,
  LegendContainer,
  Filters,
  Label,
  DownloadContainer,
  PlotRatioContainer,
  LegendLabel
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Chart from "../../../components/common/Chart";
import Download from "../../../components/common/WidgetDownload";
import DropdownWithMultiSelect from "../../../components/common/DropdownWithMultiSelect";

import {
  DEVICE_SIZES_PX,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../constants/AppConstants";
import { constructChart, getLegend, getLegendOption, normaliseData } from "./helpers";
import Mixpanel from "../../../services/MixPanel";

const CompareWidget = ({
  data,
  config,
  filters,
  onFilterChange,
  onDownload
}) => {
  const [isRatioChecked, toggleRatio] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState(null)

  const chartOptions = useMemo(() => {
    if (!!data?.length && !!config && !!filters) {
      if (!!config?.optionSelection && !selectedFilters) return null;

      const normalisedData = normaliseData({ data, filters: selectedFilters?.metrics })

      const options = constructChart({
        data: normalisedData,
        config,
        entityFilter: selectedFilters?.compareBy,
        metricFilter: selectedFilters?.metrics,
        isRatio: isRatioChecked,
      })
      return options;
    }

    return null;
  }, [
    data,
    config,
    selectedFilters?.compareBy,
    selectedFilters?.metrics,
    isRatioChecked,
  ]);

  const handleFilterChange = ({ filter, options }) => {
    if (filter?.type === "trigger") {
      onFilterChange({ field: filter?.updateKey, value: options?.value })
    } else {
      setSelectedFilters(sf => ({ ...sf, [filter?.name]: options }))
    }
  }

  useEffect(() => {
    if (!!config && !!filters) {
      const triggerFilter = config?.filters?.find(f => f?.type === "trigger")
      const selected = triggerFilter?.options?.find(o => o?.value === filters[triggerFilter?.name])
      const nonTriggerFilters = config?.filters?.filter(f => f?.type !== "trigger")
      setSelectedFilters(sf => {
        const newFilters = { ...sf, [triggerFilter?.name]: selected }
        nonTriggerFilters.forEach(f => {
          if (!sf?.[f?.name]) {
            if (f?.selectionType === "single") {
              newFilters[f?.name] = f?.options[0]
            } else {
              newFilters[f?.name] = f?.options?.slice(0, 2)
            }
          }
        })
        return newFilters
      })
    }
  }, [filters, config])

  return (
    <CompareContainer>
      <Header>
        <TitleContainer>
          {
            !!config?.showTitle && <Title text={config.title} />
          }
          {
            !!config?.filters?.length && config?.filters?.map((filter) => (
              filter?.selectionType === "single" ? (
                <Dropdown
                  idKey="display"
                  valueKey="display"
                  options={filter?.options}
                  selected={selectedFilters?.[filter?.name]}
                  onChange={(options) => handleFilterChange({ filter, options })}
                />
              ) : (
                <DropdownWithMultiSelect
                  idKey="display"
                  valueKey="display"
                  selected={selectedFilters?.[filter?.name]}
                  options={filter?.options}
                  displayFormatter={() => getLegendOption(selectedFilters?.[filter?.name])}
                  onChange={(options) => handleFilterChange({ filter, options })}
                  customOptionsContainerStyle={{
                    padding: "4px",
                  }}
                  customOptionStyle={{
                    gap: "0",
                  }}
                  maxSelectionLimit={2}
                  minSelectionLimit={2}
                  disabledTextColor="#A0AEC0"
                />
              )
            ))
          }
        </TitleContainer>
        {
          !!onDownload && (
            <DownloadContainer>
              <PlotRatioContainer>
                {!!config?.plotRatio && !!chartOptions && !!data?.length && (
                  <Label>
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        toggleRatio(e.target.checked);
                        Mixpanel.trackEvent("Compare Widget Action", {
                          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
                          [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
                          [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: "Plot Ratio",
                        });
                      }}
                    />
                    Plot ratio
                  </Label>
                )}
              </PlotRatioContainer>
              <Download onDownload={onDownload} />
            </DownloadContainer>
          )
        }
      </Header>
      <Body>
        {
          !!chartOptions && <Chart options={chartOptions} />
        }
        {
          (!chartOptions || !data?.length) && <WidgetEmptyState />
        }
      </Body>
      <Footer>
        {
          (!!config?.legends && !!chartOptions) && (
            <LegendContainer>
              {getLegend(selectedFilters?.metrics)}
            </LegendContainer>
          )
        }
      </Footer>
    </CompareContainer>
  );
};

export default CompareWidget;