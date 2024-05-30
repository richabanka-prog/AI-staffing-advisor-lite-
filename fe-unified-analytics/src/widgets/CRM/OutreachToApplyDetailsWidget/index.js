import React, { useEffect, useMemo, useState } from "react";

import {
  OutreachToApplyDetailsWidgetContainer,
  Header,
  ContentContainer,
  LabelWithValueContainer,
  LabelText,
  ValueText,
  StatsGroupContainer,
  StatsContainer,
  LabelTextPercentage,
  LabelTextValue,
  DescriptionText,
  StatsWithIconContainer,
  ContentTitleText,
  ContentValueText,
  EmptyContainer,
} from "./styles";

import Dropdown from "../../../components/common/Dropdown";
import ProgressBar from "../../../components/common/ProgressBar";
import Title from "../../../components/common/Title";
import Icon from "../../../components/common/Icon";
import { CAMPAIGN_ID, CAMPAIGN_NAME, parseData } from "./helpers";
import { fetchCampaigns } from "./apiHelpers";
import EmptyText from "../../../components/common/EmptyText";

const OutreachToApplyDetailsWidget = ({
  data,
  config,
  uiConfig,
  filters,
  onTriggerLocalFilter,
}) => {
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const [campaignList, setCampaignList] = useState([]);

  useEffect(() => {
    const fetchCampaignsData = async () => {
      const campaigns = await fetchCampaigns(filters, config);
      setCampaignList(campaigns);
    };
    if (!campaignList?.length && !!Object.keys(filters)?.length) {
      fetchCampaignsData(filters);
    }
  }, [campaignList, filters, config]);

  useEffect(() => {
    if (!!campaignList?.length) {
      setSelectedCampaign((sel) => sel || campaignList[0]);
    }
  }, [campaignList]);

  const parsedData = useMemo(() => {
    return parseData(data, config);
  }, [data, config]);

  const handleCampaignUpdate = (updatedCampaignId) => {
    setSelectedCampaign(updatedCampaignId);
    if (!!onTriggerLocalFilter && !!config?.isTriggerLocalFilterRequired) {
      onTriggerLocalFilter({
        field: config?.campaignUpdateFilter,
        value: updatedCampaignId,
      });
    }
  };

  const getCampaignCount = () => {
    const dataToParse = data?.at(-1);
    const campaignCount =
      dataToParse?.[config?.campaignsCountTargetKey]?.[config?.valueKey] || 0;
    return campaignCount;
  };

  useEffect(() => {
    if (!!campaignList?.length && !config?.isTriggerLocalFilterRequired) {
      setSelectedCampaign((sel) => sel || campaignList?.[0]);
    }
  }, [campaignList, config?.isTriggerLocalFilterRequired]);

  useEffect(() => {
    if (
      !!filters?.[config?.filterTargetKey1] &&
      !!config?.isTriggerLocalFilterRequired &&
      !!campaignList
    ) {
      const selectedFilterTarget = campaignList?.find(
        (obj) => obj?.[CAMPAIGN_ID] === filters?.[config?.filterTargetKey1]
      );
      setSelectedCampaign(selectedFilterTarget);
    }
  }, [
    filters?.[config?.filterTargetKey1],
    campaignList,
    config?.isTriggerLocalFilterRequired,
  ]);

  return (
    <OutreachToApplyDetailsWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.dynamicOptionSelection && !!campaignList?.length && (
          <Dropdown
            options={campaignList}
            idKey={CAMPAIGN_ID}
            valueKey={CAMPAIGN_NAME}
            selected={selectedCampaign}
            onChange={handleCampaignUpdate}
            customOptionsContainerStyle={{ width: "100%" }}
          />
        )}
      </Header>
      {!!data?.length ? (
        <ContentContainer>
          <LabelWithValueContainer>
            <ContentTitleText>Campaigns :</ContentTitleText>
            <ContentValueText>{getCampaignCount()}</ContentValueText>
          </LabelWithValueContainer>
          <StatsGroupContainer>
            {!!parsedData &&
              parsedData.map((item) => (
                <StatsContainer>
                  <LabelWithValueContainer vertical>
                    <LabelText>{item.label}</LabelText>
                    <ValueText>{item.value}</ValueText>
                  </LabelWithValueContainer>
                  <DescriptionText>{item.description}</DescriptionText>
                  <ProgressBar
                    value={item.progress}
                    color={item.color}
                    baseBarStyle={{ height: "0.75rem" }}
                    progressBarStyle={{
                      height: "0.75rem",
                      borderTopRightRadius: "0",
                      borderBottomRightRadius: "0",
                    }}
                  />
                  <StatsWithIconContainer>
                    <Icon
                      name={config?.emailIcon}
                      height="16"
                      width="16"
                      alt="email"
                    />
                    <LabelTextPercentage>
                      {item.emailPercentage}
                    </LabelTextPercentage>
                    <LabelTextValue>{item.emailValue}</LabelTextValue>
                  </StatsWithIconContainer>
                  {!!item?.phonePercetage && (
                    <StatsWithIconContainer>
                      <Icon
                        name={config?.mobileIcon}
                        height="16"
                        width="16"
                        alt="email"
                      />
                      <LabelTextPercentage>
                        {item.phonePercetage}
                      </LabelTextPercentage>
                      <LabelTextValue>{item.phoneValue}</LabelTextValue>
                    </StatsWithIconContainer>
                  )}
                </StatsContainer>
              ))}
          </StatsGroupContainer>
        </ContentContainer>
      ) : (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
    </OutreachToApplyDetailsWidgetContainer>
  );
};

export default OutreachToApplyDetailsWidget;
