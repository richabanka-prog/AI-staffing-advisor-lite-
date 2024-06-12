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
  StatsWithIconContainer,
  ContentTitleText,
  ContentValueText,
  EmptyContainer,
  DiffFromLastMonthContainer,
  DiffFromLastMonthText,
} from "./styles";

import Dropdown from "../../../components/common/Dropdown";
import ProgressBar from "../../../components/common/ProgressBar";
import Title from "../../../components/common/Title";
import Icon from "../../../components/common/Icon";
import { parseCampaigns, parseData } from "./helpers";
import EmptyText from "../../../components/common/EmptyText";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const DROPDOWN_STYLE = { zIndex: 3, width: "100%" };

const CUSTOM_OPTION_STYLE = {
  minWidth: "10rem",
  maxWidth: "14rem",
  width: "100%",
};

const SELECT_ALL_KEY = "%,None";

const OutreachToApplyDetailsWidget = ({
  data,
  config,
  uiConfig,
  filters,
  onTriggerLocalFilter,
}) => {
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const [campaignList, setCampaignList] = useState([]);

  const CUSTOM_OPTIONS_CONTAINER_STYLE = {
    ...(uiConfig &&
      uiConfig?.width < DEVICE_SIZES_PX.MOBILE && {
        width: "100%",
      }),
  };

  useEffect(() => {
    if (!!campaignList?.length) {
      setSelectedCampaign((sel) => sel || campaignList[0]);
    }
  }, [campaignList]);

  const parsedData = useMemo(() => {
    return parseData(data, config);
  }, [data, config]);

  const handleCampaignUpdate = (updatedCampaign) => {
    setSelectedCampaign(updatedCampaign);
    if (
      !!onTriggerLocalFilter &&
      !!config?.isTriggerLocalFilterRequired &&
      campaignList?.length > 1
    ) {
      onTriggerLocalFilter({
        field: config?.campaignUpdateFilter,
        value: updatedCampaign.key?.length
          ? updatedCampaign.key
          : SELECT_ALL_KEY,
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
    setCampaignList(parseCampaigns(filters.campaigns));
  }, [filters]);

  useEffect(() => {
    if (!!campaignList?.length && !config?.isTriggerLocalFilterRequired) {
      setSelectedCampaign((sel) => sel || campaignList?.[0]);
    }
  }, [campaignList, config?.isTriggerLocalFilterRequired]);

  useEffect(() => {
    if (!!config?.isTriggerLocalFilterRequired && !!campaignList) {
      const filterKey =
        filters?.[config?.filterTargetKey1] === SELECT_ALL_KEY
          ? ""
          : filters?.[config?.filterTargetKey1];
      const selectedFilterTarget = campaignList?.find(
        (obj) => obj?.key === filterKey
      );
      setSelectedCampaign(selectedFilterTarget);
    }
  }, [filters, campaignList, config]);

  return (
    <OutreachToApplyDetailsWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.dynamicOptionSelection && (
          <Dropdown
            options={campaignList}
            idKey={"key"}
            valueKey={"display"}
            selected={selectedCampaign}
            onChange={handleCampaignUpdate}
            dropdownButtonStyle={
              uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                ? DROPDOWN_BUTTON_STYLE
                : {}
            }
            customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            style={
              uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? DROPDOWN_STYLE : {}
            }
            customOptionStyle={CUSTOM_OPTION_STYLE}
          />
        )}
      </Header>
      {!!data?.length ? (
        <ContentContainer>
          <LabelWithValueContainer>
            <ContentTitleText>Campaigns :</ContentTitleText>
            <ContentValueText>{getCampaignCount()}</ContentValueText>
          </LabelWithValueContainer>
          <StatsGroupContainer screenWidth={uiConfig?.width}>
            {!!parsedData &&
              parsedData.map((item) => (
                <StatsContainer key={item.label}>
                  <LabelWithValueContainer vertical>
                    <LabelText>{item.label}</LabelText>
                    <ValueText>{item.value}</ValueText>
                  </LabelWithValueContainer>
                  <DiffFromLastMonthContainer>
                    {!!item.diffIcon && (
                      <Icon name={item.diffIcon} alt={item.diffIcon} />
                    )}{" "}
                    <DiffFromLastMonthText screenWidth={uiConfig?.width}>
                      {item?.diffFromLastMonth}
                    </DiffFromLastMonthText>{" "}
                  </DiffFromLastMonthContainer>
                  <ProgressBar
                    value={item.progress}
                    color={item.color}
                    baseBarStyle={{ height: "0.75rem" }}
                    progressBarStyle={{
                      height: "0.75rem",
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
                    <LabelTextValue>
                      {formatNumberThousandSeparatedWithoutCurrency(
                        item.emailValue
                      )}
                    </LabelTextValue>
                  </StatsWithIconContainer>
                  {!!item?.showSMSValues && (
                    <StatsWithIconContainer>
                      <Icon
                        name={config?.mobileIcon}
                        height="16"
                        width="16"
                        alt="email"
                      />
                      <LabelTextPercentage>
                        {item.smsPercentage}
                      </LabelTextPercentage>
                      <LabelTextValue>
                        {formatNumberThousandSeparatedWithoutCurrency(
                          item.smsValue
                        )}
                      </LabelTextValue>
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
