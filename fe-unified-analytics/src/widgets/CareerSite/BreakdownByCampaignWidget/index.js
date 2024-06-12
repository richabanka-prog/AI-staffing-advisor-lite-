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
import Tab from '../../../components/common/Tab';

import {
  parseTrafficData,
  parseSpendAndImpactData,
  parseTopSourcesData,
  parseCampaigns
} from './helpers';
import { DEVICE_SIZES_PX } from '../../../constants/AppConstants';
import { getDropdownOptionsStyles } from '../../../utils/helpers';

const INFO_TEXT = "These are lifetime metrics and will not be impacted by date selected in the page"

const TAB_OPTIONS = [{ name: "Traffic" }, { name: "Spend & Impact" }, { name: "Top Sources(by conversion)" }];

const BreakdownByCampaignWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter
}) => {
  const [campaignFilter, setCampaignFilter] = useState(null)
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS[0].name)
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
    if (onTriggerLocalFilter && !!config?.visitorsUpdateFilterKeys?.length) {
      config.visitorsUpdateFilterKeys.forEach(item => {
        onTriggerLocalFilter({
          field: item,
          value: option.key,
        });
      })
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
  }, [campaigns, filters]);

  useEffect(() => {
    if (!!filters?.visitors && !!config?.trafficOptions?.length) {
      setTrafficFilter(config.trafficOptions.find((item) => item.key === filters.visitors));
    }
  }, [config?.trafficOptions, filters]);

  const isMobile = !!uiConfig && uiConfig.width < DEVICE_SIZES_PX.MOBILE

  return (
    <BreakdownByCampaignWidgetContainer screenWidth={uiConfig?.width}>
      <Header screenWidth={uiConfig?.width}>
        <TitleContainer screenWidth={uiConfig?.width}>
          {
            !!config?.showTitle && <Title text={config?.title || ""} />
          }
          {
            (!!config?.optionSelection && !!data?.length) && (
              <Dropdown
                options={campaigns}
                idKey="display"
                valueKey="display"
                selected={campaignFilter}
                onChange={handleCampaignChange}
                {...getDropdownOptionsStyles(uiConfig)}
                style={{ zIndex: 2 }}
              />
            )
          }
        </TitleContainer>
        <InfoContainer screenWidth={uiConfig?.width}>
          <Icon name="info" alt="info" />
          <InfoText>{INFO_TEXT}</InfoText>
        </InfoContainer>
      </Header>
      {
        !!data?.length && (
          <ContentContainer screenWidth={uiConfig?.width}>
            <Tab
              options={TAB_OPTIONS}
              displayKey="name"
              selected={selectedTab}
              onTabChange={(opt) => setSelectedTab(opt.name)}
            />
            {
              (!isMobile || (!!isMobile && selectedTab === TAB_OPTIONS[0].name)) && (
                <Section
                  title="traffic"
                  options={config?.trafficOptions || []}
                  selected={trafficFilter}
                  isMobile={isMobile}
                  onOptionChange={handleTrafficVistorsChange}
                >
                  {
                    isMobile && (
                      <Dropdown
                        options={config?.trafficOptions || []}
                        idKey="display"
                        valueKey="display"
                        selected={trafficFilter}
                        onChange={handleTrafficVistorsChange}
                        {...getDropdownOptionsStyles(uiConfig)}
                      />
                    )
                  }
                  <StatWithColumnChartWidget
                    data={trafficData}
                    config={{
                      ...config.widgetConfigs.traffic,
                      label: trafficFilter?.display?.toLocaleLowerCase()?.includes("total") ? trafficFilter?.display : `Total ${trafficFilter?.display}`,
                      chartLabel: trafficFilter?.display
                    }}
                    uiConfig={uiConfig}
                  />
                </Section>
              )
            }
            {
              (!isMobile || (!!isMobile && selectedTab === TAB_OPTIONS[1].name)) && (
                <Section title="Spend & impact" isMobile={isMobile}>
                  <SpendAndImpactWidget
                    data={spendAndImpactData}
                    config={config.widgetConfigs.spendAndImpact}
                  />
                </Section>
              )
            }
            {
              (!isMobile || (!!isMobile && selectedTab === TAB_OPTIONS[2].name)) && (
                <Section title="Top source(By conversion)" isMobile={isMobile}>
                  <PieChartWithLegendsWidget
                    data={topSourcesData}
                    config={config.widgetConfigs.topSources}
                  />
                </Section>
              )
            }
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
