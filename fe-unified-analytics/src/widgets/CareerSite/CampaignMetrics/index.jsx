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
import WidgetDownload from "../../../components/common/WidgetDownload";

import { parseData, parseOptions } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const CampaignMetricsWidget = ({
  data,
  config,
  filters,
  onDownload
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
      Mixpanel.trackEvent("Spend And Impact Option selected", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
        [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option,
      });
    }
  };

  useEffect(() => {
    setOptions(parseOptions(filters?.[config?.filters?.[0]?.optionsListKey] || [], config));
  }, [filters, config])

  useEffect(() => {
    if (!!options?.length) {
      setSelection(options?.find((item) => item?.key === filters?.campaign) || options?.[0]);
    }
  }, [options, filters]);

  const isDataEmpty = !!stats?.isEmpty

  return (
    <CampaignMetricsWidgetContainer isEmpty={!data?.length}>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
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
                      <InfoContainer>
                        <p>{config?.infoText || ""}</p>
                      </InfoContainer>
                      <Arrow />
                    </>
                  )
                }
              </IconContainer>
            )
          }
          {
            !!config?.optionSelection && (
              <Dropdown
                options={options}
                idKey={config?.filters?.[0]?.optionIdKey || "name"}
                valueKey={config?.filters?.[0]?.optionValueKey || "name"}
                selected={selection}
                onChange={handleCampaignFilterChange}
              />
            )
          }
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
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
