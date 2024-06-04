import React, { useState, useEffect } from 'react';

import {
  BreakdownByCampaignWidgetContainer,
  Header,
  InfoContainer,
  InfoText,
  TitleContainer,
  ContentContainer,
  EmptyContainer
} from "./styles"

import Title from '../../../components/common/Title';
import Dropdown from '../../../components/common/Dropdown';
import Icon from '../../../components/common/Icon';
import Section from './Section';
import StatWithColumnChartWidget from '../../common/StatWithColumnChartWidget';
import SpendAndImpactWidget from '../SpendAndImpactWidget';
import PieChartWithLegendsWidget from '../../common/PiechartWithLegendsWidget';
import EmptyText from '../../../components/common/EmptyText';

import {
  parseTrafficData,
  parseSpendAndImpactData,
  parseTopSourcesData,
  parseCampaigns
} from './helpers';

const INFO_TEXT = "These are lifetime metrics and will not be impacted by date selected in the page"

const BreakdownByCampaignWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter
}) => {
  const [campaignFilter, setCampaignFilter] = useState(null)
  const [trafficFilter, setTrafficFilter] = useState(null)
  const [campaigns, setCampaigns] = useState([])

  const trafficData = parseTrafficData(data, config)
  const spendAndImpactData = parseSpendAndImpactData(data, config)
  const topSourcesData = parseTopSourcesData(data, config)

  const handleCampaignChange = (option) => {
    if (onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.campaignUpdateFilterKey,
        value: option.key,
      });
    }
  }

  const handleTrafficVistorsChange = (option) => {
    if (onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.visitorsUpdateFilterKey,
        value: option.key,
      });
    }
  }

  useEffect(() => {
    if (!!filters?.campaigns) {
      setCampaigns(parseCampaigns(filters.campaigns));
    }
  }, [filters])

  useEffect(() => {
    if (!!campaigns?.length) {
      const filterId = filters?.campaign || ""
      setCampaignFilter(campaigns.find((item) => item.key === filterId));
    }
    if (!!filters && !!campaigns?.length) {
    } else if (!filters?.campaign && !!campaigns?.length) {
      setCampaignFilter(campaigns[0])
    }
  }, [campaigns, filters]);

  useEffect(() => {
    if (!!filters?.visitors && !!config?.trafficOptions?.length) {
      setTrafficFilter(config.trafficOptions.find((item) => item.key === filters.visitors));
    }
  }, [config?.trafficOptions, filters]);

  return (
    <BreakdownByCampaignWidgetContainer>
      <Header>
        <TitleContainer>
          {
            !!config?.showTitle && <Title text={config?.title || ""} />
          }
          {
            !!config?.optionSelection && (
              <Dropdown
                options={campaigns}
                idKey="display"
                valueKey="display"
                selected={campaignFilter}
                onChange={handleCampaignChange}
                customOptionsContainerStyle={{ width: "100%" }}
                style={{ zIndex: 2 }}
              />
            )
          }
        </TitleContainer>
        <InfoContainer>
          <Icon name="info" alt="info" />
          <InfoText>{INFO_TEXT}</InfoText>
        </InfoContainer>
      </Header>
      {
        !!data?.length && (
          <ContentContainer>
            <Section
              title="traffic"
              options={config?.trafficOptions || []}
              selected={trafficFilter}
              onOptionChange={handleTrafficVistorsChange}
            >
              <StatWithColumnChartWidget
                data={trafficData}
                config={{ ...config.widgetConfigs.traffic, label: trafficFilter?.display?.toLocaleLowerCase()?.includes("total") ? trafficFilter?.display : `Total ${trafficFilter?.display}` }}
              />
            </Section>
            <Section title="Spend & impact">
              <SpendAndImpactWidget
                data={spendAndImpactData}
                config={config.widgetConfigs.spendAndImpact}
              />
            </Section>
            <Section title="Top source(By conversion)">
              <PieChartWithLegendsWidget
                data={topSourcesData}
                config={config.widgetConfigs.topSources}
              />
            </Section>
          </ContentContainer>
        )
      }
      {
        !data?.length && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
    </BreakdownByCampaignWidgetContainer>
  );
}

export default BreakdownByCampaignWidget;
