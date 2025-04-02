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
  DiffFromLastMonthContainer,
  DiffFromLastMonthText,
  DiffProgressBarContainer,
} from "./styles";

import ProgressBar from "../../../components/common/ProgressBar";
import Title from "../../../components/common/Title";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import { parseCampaigns, parseData } from "./helpers";
import {
  DEVICE_SIZES_PX,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../constants/AppConstants";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import MultiSelectDropdown from "../../../components/common/MultiSelectDropdown";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const DROPDOWN_STYLE = { zIndex: 3, width: "100%" };

const SELECT_ALL_KEY = "-NULL";

const CUSTOM_OPTION_STYLE = {
  width: "100%",
};

const MULTISELECT_DROPDOWN_MENU_STYLE = {
  marginTop: "0",
  zIndex: "3",
};

const MULTISELECT_OPTIONS_CONTAINER_STYLE = {
  maxHeight: "10rem",
};

const dropdownFormatter = (key, selectedOptionLabel) => (
  <>
    <strong>{`${key}`} :&nbsp;</strong>
    <span>{selectedOptionLabel || ""}</span>
  </>
);

const OutreachToApplyDetailsWidget = ({
  data,
  config,
  uiConfig,
  filters,
  onTriggerLocalFilter,
}) => {
  const [selectedCampaign, setSelectedCampaign] = useState("");

  const [campaignList, setCampaignList] = useState([]);

  const MULTISELECT_DROPDOWN_BUTTON_STYLE = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    backgroundColor: "#ffffff",
    padding: "0.5rem 1rem",
    border: "1px solid rgba(0, 0, 0, 0.12)",
    borderRadius: "0.3rem",
    color: "#374151",
    fontSize: "0.9rem",
    fontWeight: "500",
    cursor: "pointer",
    maxWidth: "20rem",
    ...(uiConfig?.width < DEVICE_SIZES_PX.MOBILE && {
      width: "100%",
    }),
  };

  useEffect(() => {
    if (!!campaignList?.length) {
      setSelectedCampaign((sel) => sel || campaignList?.[0]?.key);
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
        value: updatedCampaign?.length ? updatedCampaign : SELECT_ALL_KEY,
      });
    }
    const selectedCampaignObj = campaignList.find(
      (item) => item["key"] === updatedCampaign
    );
    if (!!selectedCampaignObj) {
      onTrackMixPanelEvent("CRM Analytics Widget Action", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        "Screen name": config?.screenName || "CRM Analytics",
        "Selection Made": selectedCampaignObj?.display,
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
    setCampaignList(parseCampaigns(filters?.campaigns));
  }, [filters]);

  useEffect(() => {
    if (!!campaignList?.length && !config?.isTriggerLocalFilterRequired) {
      setSelectedCampaign((sel) => sel || campaignList?.[0]?.key);
    }
  }, [campaignList, config?.isTriggerLocalFilterRequired]);

  useEffect(() => {
    if (!!config?.isTriggerLocalFilterRequired && campaignList?.length > 1) {
      const filterKey =
        filters?.[config?.filterTargetKey1] === SELECT_ALL_KEY
          ? ""
          : filters?.[config?.filterTargetKey1];
      const selectedFilterTarget = campaignList?.find(
        (obj) => obj?.key === filterKey
      );
      setSelectedCampaign(selectedFilterTarget?.key);
    }
  }, [filters, campaignList, config]);

  return (
    <OutreachToApplyDetailsWidgetContainer isEmpty={!data?.length || !config || !parsedData}>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.dynamicOptionSelection && !!config && !!parsedData && (
          <MultiSelectDropdown
            title={"Campaigns"}
            options={campaignList}
            idKey={"key"}
            valueKey={"display"}
            activeDropdown={true}
            selected={selectedCampaign}
            onChange={handleCampaignUpdate}
            style={
              uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? DROPDOWN_STYLE : {}
            }
            customOptionStyle={CUSTOM_OPTION_STYLE}
            displayFormatterHtml={(selectedOption) =>
              dropdownFormatter("Campaign", selectedOption?.["display"])
            }
            placeholder={"Search by Campaigns"}
            dropdownButtonStyle={MULTISELECT_DROPDOWN_BUTTON_STYLE}
            dropdownMenuStyle={MULTISELECT_DROPDOWN_MENU_STYLE}
            customOptionsContainerStyle={MULTISELECT_OPTIONS_CONTAINER_STYLE}
          />
        )}
      </Header>
      {!!data?.length && !!config && !!parsedData ? (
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
                  <DiffProgressBarContainer>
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
                  </DiffProgressBarContainer>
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
        <WidgetEmptyState/>
      )}
    </OutreachToApplyDetailsWidgetContainer>
  );
};

export default OutreachToApplyDetailsWidget;
