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

import { BREAKDOWN_TRAFFIC_CONFIG, BREAKDOWN_TRAFFIC_DATA } from '../../../configs/CareerSite/BreakdownTraffic';
import { BREAKDOWN_SPEND_AND_IMPACT_CONFIG } from '../../../configs/CareerSite/BreakdownSpendAndImpact';
import PieChartWithLegendsWidget from '../../common/PiechartWithLegendsWidget';
import { BREAKDOWN_TOP_SOURCES_CONFIG, BREAKDOWN_TOP_SOURCES_DATA } from '../../../configs/CareerSite/BreakdownTopSources';

const INFO_TEXT = "These are lifetime metrics and will not be impact with date selected in the page"

const BreakdownByCampaignWidget = ({
  data,
  config,
  uiConfig
}) => {
  const [selection, setSelection] = useState(null)

  useEffect(() => {
    if (config?.options?.length) {
      setSelection(sel => sel || config?.options[0]);
    }
  }, [config?.options]);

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
                options={config?.options || []}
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
            config={{ ...BREAKDOWN_TRAFFIC_CONFIG, showTitle: false, optionSelection: false }}
            data={BREAKDOWN_TRAFFIC_DATA}
          />
        </Section>
        <Section title="Spend & impact">
          <SpendAndImpactWidget
            config={{ ...BREAKDOWN_SPEND_AND_IMPACT_CONFIG, showTitle: false, optionSelection: false }}
          />
        </Section>
        <Section title="Top source(By conversion)">
          <PieChartWithLegendsWidget
            data={BREAKDOWN_TOP_SOURCES_DATA}
            config={{ ...BREAKDOWN_TOP_SOURCES_CONFIG, showTitle: false, optionSelection: false }}
          />
        </Section>
      </ContentContainer>
    </BreakdownByCampaignWidgetContainer>
  );
}

export default BreakdownByCampaignWidget;
