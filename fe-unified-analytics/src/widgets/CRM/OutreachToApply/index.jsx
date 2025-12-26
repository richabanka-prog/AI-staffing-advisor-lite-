import React, { useEffect, useMemo, useState } from "react";

import {
  OutreachToApplyWidgetContainer,
  Header,
  Body,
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
  TitleContainer,
} from "./styles";

import ProgressBar from "../../../components/common/ProgressBar";
import Title from "../../../components/common/Title";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import MultiSelectDropdown from "../../../components/common/MultiSelectDropdown";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { parseCampaigns, parseData } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY, } from "../../../constants/AppConstants";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import Mixpanel from "../../../services/MixPanel";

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
};

const OutreachToApplyWidget = ({
  data,
  config,
  filters,
  onFilterChange,
  onDownload
}) => {
  const [selectedCampaign, setSelectedCampaign] = useState("");
  const [campaignList, setCampaignList] = useState([]);

  const parsedData = useMemo(() => {
    return parseData(data, config);
  }, [data, config]);

  const handleCampaignUpdate = (updatedCampaign) => {
    setSelectedCampaign(updatedCampaign);
    if (!!onFilterChange && campaignList?.length > 1) {
      onFilterChange({
        field: config?.campaignUpdateFilter,
        value: updatedCampaign?.length ? updatedCampaign : SELECT_ALL_KEY,
      });
    }
    const selectedCampaignObj = campaignList.find(
      (item) => item["key"] === updatedCampaign
    );
    if (!!selectedCampaignObj) {
      Mixpanel.trackEvent("CRM Analytics Widget Action", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
        [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: selectedCampaignObj?.display,
      });
    }
  };

  const getCampaignCount = () => {
    const dataToParse = data?.at(-1);
    const campaignCount = dataToParse?.[config?.campaignsKey] || 0;
    return campaignCount;
  };

  useEffect(() => {
    if (!!campaignList?.length) {
      setSelectedCampaign((sel) => sel || campaignList?.[0]?.key);
    }
  }, [campaignList]);

  useEffect(() => {
    setCampaignList(parseCampaigns(filters?.campaigns));
  }, [filters]);

  return (
    <OutreachToApplyWidgetContainer isEmpty={!data?.length || !config || !parsedData}>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {
            !!config?.optionSelection && !!campaignList?.length && (
              <MultiSelectDropdown
                title={"Campaigns"}
                options={campaignList}
                idKey={"key"}
                valueKey={"display"}
                activeDropdown={true}
                selected={selectedCampaign}
                onChange={handleCampaignUpdate}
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
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          (!!data?.length && !!config && !!parsedData) && (
            <>
              <LabelWithValueContainer>
                <ContentTitleText>Campaigns :</ContentTitleText>
                <ContentValueText>{getCampaignCount()}</ContentValueText>
              </LabelWithValueContainer>
              <StatsGroupContainer>
                {!!parsedData &&
                  parsedData.map((item) => (
                    <StatsContainer key={item.label}>
                      <LabelWithValueContainer vertical>
                        <LabelText>{item.label}</LabelText>
                        <ValueText>{item.value}</ValueText>
                      </LabelWithValueContainer>
                      <DiffProgressBarContainer>
                        <DiffFromLastMonthContainer>
                          {!!item.diff?.icon && (
                            <Icon name={item.diff?.icon} alt={item.diff?.icon} />
                          )}{" "}
                          <DiffFromLastMonthText>
                            {item?.diff?.text}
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
                          name={config?.icons?.email}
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
                            name={config?.icons?.mobile}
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
                  ))
                }
              </StatsGroupContainer>
            </>
          )
        }
        {
          (!data?.length || !config || !parsedData) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </OutreachToApplyWidgetContainer>
  );
};

export default OutreachToApplyWidget;
