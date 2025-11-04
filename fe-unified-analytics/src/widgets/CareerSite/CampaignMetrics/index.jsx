import React, { useEffect, useMemo, useState } from "react";

import {
  CampaignMetricsWidgetContainer,
  Header,
  TitleContainer,
  InfoContainer,
  IconContainer,
  Arrow,
  ContentContainer,
  SpendContainer,
  SpendValueContainer,
  SpendValue,
  DescText,
  ImpactContainer,
  Impact,
  ImpactValue,
} from "./styles";

import Title from "../../../components/common/Title";
import Icon from "../../../components/common/Icon";
import ProgressBar from "../../../components/common/ProgressBar";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { parseData, parseOptions } from "./helpers";
import { getDropdownOptionsStyles } from "../../../utils/helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const CampaignMetricsWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter
}) => {
  const [options, setOptions] = useState([])
  const [selection, setSelection] = useState(null);
  const [isInfoHovering, toggleHovering] = useState(false)

  const stats = useMemo(() => {
    if (!data?.length || !config || !selection) return null
    return parseData(data, config, selection)
  }, [data, config, selection])

  const handleCampaignFilterChange = (option) => {
    setSelection(option);
    if (!!option) {
      onTrackMixPanelEvent("Spend And Impact Option selected", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        "Screen name": config?.screenName || "",
        "Selection Made": option,
      });
    }
  };

  useEffect(() => {
    setOptions(parseOptions(filters?.[config?.optionsListKey], config));
  }, [filters, config])

  useEffect(() => {
    if (!!options?.length) {
      setSelection(options.find((item) => item.key === filters.campaign) || options[0]);
    }
  }, [options, filters]);

  const isDataEmpty = !!stats?.isEmpty

  return (
    <CampaignMetricsWidgetContainer isEmpty={!data?.length}>
      {
        !!config?.showTitle && (
          <Header>
            <TitleContainer>
              <Title text={config?.title || ""} />
              {
                !!config?.infoText && (
                  <IconContainer>
                    <Icon
                      name="info"
                      onMouseEnter={() => toggleHovering(true)}
                      onMouseLeave={() => toggleHovering(false)}
                      height="18"
                      width="18"
                      style={{ cursor: "pointer", paddingTop: "0.1rem" }}
                    />
                    {
                      isInfoHovering && (
                        <>
                          <InfoContainer screenWidth={uiConfig?.width}>
                            <p>{config?.infoText || ""}</p>
                          </InfoContainer>
                          <Arrow />
                        </>
                      )
                    }
                  </IconContainer>
                )
              }
            </TitleContainer>
            {!!config?.optionSelection && (
              <Dropdown
                options={options}
                idKey={config?.optionIdKey || "name"}
                valueKey={config?.optionValueKey || "name"}
                selected={selection}
                onChange={handleCampaignFilterChange}
                {...getDropdownOptionsStyles(uiConfig)}
              />
            )}
          </Header>
        )
      }
      <ContentContainer>
        {
          (!!data?.length && !isDataEmpty) && (
            <>
              <SpendContainer>
                <SpendValueContainer>
                  <SpendValue>{stats?.spend}</SpendValue>
                </SpendValueContainer>
                <DescText>Total Spend</DescText>
              </SpendContainer>
              <ImpactContainer>
                <Impact>
                  <ProgressBar color="#8089DE" value={stats?.applicationsPercentValue || 0} />
                  <ImpactValue>{`${stats?.applications} (${stats?.applicationsPercent})`}</ImpactValue>
                  <DescText>Applications impacted</DescText>
                </Impact>
                <Impact>
                  <ProgressBar color="#8089DE" value={stats?.hiresPercentValue || 0} />
                  <ImpactValue>{`${stats?.hires} (${stats?.hiresPercent})`}</ImpactValue>
                  <DescText>Hires impacted</DescText>
                </Impact>
              </ImpactContainer>
            </>
          )
        }
        {
          (!data?.length || isDataEmpty) && (
            <WidgetEmptyState />
          )
        }
      </ContentContainer>
    </CampaignMetricsWidgetContainer>
  );
};

export default CampaignMetricsWidget;
