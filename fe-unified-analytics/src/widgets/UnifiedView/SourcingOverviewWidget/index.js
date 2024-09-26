import React, { useState, useEffect } from 'react';

import {
  SourcingOverviewWidgetContainer,
  Header,
  TitleContainer,
  ContentContainer,
  EmptyContainer
} from "./styles"

import Title from '../../../components/common/Title';
import Dropdown from '../../../components/common/Dropdown';
import Icon from '../../../components/common/Icon';
import Section from './Section';
import PieChartWithLegendsWidget from '../../common/PiechartWithLegendsWidget';
import EmptyText from '../../../components/common/EmptyText';
import Tab from '../../../components/common/Tab';

import {
  parseTrafficData,
  parseSpendAndImpactData,
  parseTopSourcesData,
  parseCampaigns,
  ALL_CAMPAIGNS
} from './helpers';
import { DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from '../../../constants/AppConstants';
import { getDropdownOptionsStyles } from '../../../utils/helpers';
import { onTrackMixPanelEvent } from '../../../helpers/eventHandler';
import SourcingEfficiencyWidget from '../SourcingEfficiencyWidget';
import { VISITORS_COMING_FROM_CONFIG, VISITORS_COMING_FROM_DATA } from '../../../configs/CareerSite/VisitorsComingFrom';
import { SOURCING_EFFICIENCY_CONFIG, SOURCING_EFFICIENCY_DATA } from '../../../configs/UnifiedView/SourcingEfficiency';

const TAB_OPTIONS = [{ name: "Traffic" }, { name: "Spend & Impact" }, { name: "Top Sources(by conversion)" }];

const SourcingOverviewWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter,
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
      onTrackMixPanelEvent(
        "Breakdown by campaign(campaign) Option Selected",
        {
          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
          "Screen name": "Career site",
          "Option Selected": option.display
        }
      );
    }
  }

  const handleTrafficVistorsChange = (option) => {
    if (onTriggerLocalFilter && !!config?.visitorsUpdateFilterKey) {
      onTriggerLocalFilter({
        field: config.visitorsUpdateFilterKey,
        value: option.key,
      });
      onTrackMixPanelEvent(
        "Breakdown by campaign(visitors) Option Selected",
        {
          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
          "Screen name": "Career site",
          "Option Selected": option.display
        }
      );
    }
  }

  useEffect(() => {
    if (!!filters?.campaigns) {
      setCampaigns(parseCampaigns(filters.campaigns));
    }
  }, [filters])

  useEffect(() => {
    if (!!campaigns?.length) {
      const filterId = filters?.campaign || ALL_CAMPAIGNS.key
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
    <SourcingOverviewWidgetContainer screenWidth={uiConfig?.width}>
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
      </Header>
      {
        // !!data?.length && (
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
                title="Source breakdown"
                // options={config?.trafficOptions || []}
                selected={trafficFilter}
                isMobile={isMobile}
                onOptionChange={handleTrafficVistorsChange}
              >
                {/* {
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
                  } */}
                <PieChartWithLegendsWidget
                  data={VISITORS_COMING_FROM_DATA}
                  config={{ ...VISITORS_COMING_FROM_CONFIG, showTitle: false }}
                />
              </Section>
            )
          }
          {
            (!isMobile || (!!isMobile && selectedTab === TAB_OPTIONS[1].name)) && (
              <Section title="Sourcing efficiency" isMobile={isMobile}>
                <SourcingEfficiencyWidget
                  data={SOURCING_EFFICIENCY_DATA}
                  config={{ ...SOURCING_EFFICIENCY_CONFIG, showTitle: false }}
                />
              </Section>
            )
          }
        </ContentContainer>
        // )
      }
      {/* // {
      //   !data?.length && (
      //     <EmptyContainer>
      //       <EmptyText />
      //     </EmptyContainer>
      //   )
      // } */}
    </SourcingOverviewWidgetContainer>
  );
}

export default SourcingOverviewWidget;
