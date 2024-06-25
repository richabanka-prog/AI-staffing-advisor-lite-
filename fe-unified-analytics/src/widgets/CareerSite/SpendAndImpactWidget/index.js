import React, { useEffect, useState } from "react";

import {
  SpendAndImpactWidgetContainer,
  Header,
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
  EmptyContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import Icon from "../../../components/common/Icon";
import ProgressBar from "../../../components/common/ProgressBar";
import EmptyText from "../../../components/common/EmptyText";
import Dropdown from "../../../components/common/Dropdown";

import { parseData, parseOptions } from "./helpers";
import { getDropdownOptionsStyles } from "../../../utils/helpers";

const SpendAndImpactWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter
}) => {
  const [options, setOptions] = useState([])
  const [selection, setSelection] = useState(null);
  const stats = parseData(data, config)
  const [isInfoHovering, toggleHovering] = useState(false)

  const handleCampaignFilterChange = (option) => {
    if (onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.campaignUpdateFilterKey,
        value: option.key,
      });
    }
  };

  useEffect(() => {
    if (!!filters?.[config?.optionsListKey]) {
      setOptions(parseOptions(filters[config.optionsListKey], config));
    }
  }, [filters, config])

  useEffect(() => {
    console.log({ options, filters })
    if (!!options?.length) {
      setSelection(options.find((item) => item.key === filters.campaign) || options[0]);
    }
  }, [options, filters]);

  return (
    <SpendAndImpactWidgetContainer>
      {
        !!config?.showTitle && (
          <Header>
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
          !!data?.length && (
            <>
              <SpendContainer>
                <SpendValueContainer>
                  <SpendValue>{stats?.spend}</SpendValue>
                </SpendValueContainer>
                <DescText>Total Spend</DescText>
              </SpendContainer>
              <ImpactContainer>
                <Impact>
                  <ProgressBar color="#8089DE" value={stats?.applicationPercentValue || 0} />
                  <ImpactValue>{`${stats?.application} (${stats?.applicationPercent})`}</ImpactValue>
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
          !data?.length && (
            <EmptyContainer>
              <EmptyText text="No data available" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </SpendAndImpactWidgetContainer>
  );
};

export default SpendAndImpactWidget;
