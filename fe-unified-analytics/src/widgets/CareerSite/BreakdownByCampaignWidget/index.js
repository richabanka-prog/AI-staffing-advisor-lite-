import React, { useState, useEffect } from 'react';

import {
  BreakdownByCampaignWidgetContainer,
  Header,
  InfoContainer,
  InfoText,
  TitleContainer,
  ContentContainer
} from "./styles"

import Title from '../../../components/common/Title';
import Dropdown from '../../../components/common/Dropdown';
import Icon from '../../../components/common/Icon';
import Section from './Section';
import StatWithColumnChartWidget from '../../common/StatWithColumnChartWidget';
import SpendAndImpactWidget from '../SpendAndImpactWidget';
import PieChartWithLegendsWidget from '../../common/PiechartWithLegendsWidget';

import { parseTrafficData, parseSpendAndImpactData, parseTopSourcesData } from './helpers';
import { fetchCampaigns } from './apiHelpers';

const INFO_TEXT = "These are lifetime metrics and will not be impact with date selected in the page"

const BreakdownByCampaignWidget = ({
  data,
  config,
  filters = {},
  uiConfig
}) => {
  const [selection, setSelection] = useState(null)
  const [campaigns, setCampaigns] = useState([])

  const trafficData = parseTrafficData(data, config)
  const spendAndImpactData = parseSpendAndImpactData(data, config)
  const topSourcesData = parseTopSourcesData(data, config)

  useEffect(() => {
    if (config?.options?.length) {
      setSelection(sel => sel || config?.options[0]);
    }
  }, [config?.options]);

  useEffect(() => {
    const fetchCampaignsData = async () => {
      console.log("in fetch ca")
      const campaigns = await fetchCampaigns(filters, config)
      console.log({ campaigns })
      // setCampaigns(campaigns)
    }
    if (!campaigns?.length && !!Object.keys(filters)?.length) {
      fetchCampaignsData(filters)
    }
  }, [campaigns, filters, config])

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
                selected={selection}
                onChange={setSelection}
                customOptionsContainerStyle={{ width: "100%" }}
              />
            )
          }
        </TitleContainer>
        <InfoContainer>
          <Icon name="info" alt="info" />
          <InfoText>{INFO_TEXT}</InfoText>
        </InfoContainer>
      </Header>
      <ContentContainer>
        <Section title="traffic" options={[{ display: "Total unique visitors" }]}>
          <StatWithColumnChartWidget
            data={trafficData}
            config={config.widgetConfigs.traffic}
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
    </BreakdownByCampaignWidgetContainer>
  );
}

export default BreakdownByCampaignWidget;
