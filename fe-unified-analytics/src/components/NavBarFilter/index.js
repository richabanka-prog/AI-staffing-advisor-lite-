import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { FilterContainer } from "./styles";

import {
  getAgencyOptions,
  getClientOptions,
  getCampaignOptions,
  getJobGroupOptions,
  CLIENTS,
  JOB_GROUPS,
  CAMPAIGNS,
  AGENCIES,
} from "./helper";

import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import MultiSelectDropdown from "../common/MultiSelectDropdown";

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  marginTop: "0.6rem",
};

const NavBarFilter = ({
  hierarchyData,
  lookerFilter,
  updateLookerFilter,
  dashboards,
  setIsFilterUpdated,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const [lastChangedFilter, setLastChangedFilter] = useState("agency");

  const agencyOptions = useMemo(
    () => getAgencyOptions(hierarchyData),
    [hierarchyData]
  );

  const [agencyFilter, setAgencyFilter] = useState(AGENCIES);

  const clientOptions = useMemo(
    () => getClientOptions(agencyFilter),
    [agencyFilter]
  );

  const [clientFilter, setClientFilter] = useState(CLIENTS);

  const campaignOptions = useMemo(
    () => getCampaignOptions(clientFilter),
    [clientFilter]
  );

  const [campaignFilter, setCampaignFilter] = useState(CAMPAIGNS);

  const jobGroupOptions = useMemo(
    () => getJobGroupOptions(campaignFilter),
    [campaignFilter]
  );

  const [jobGroupFilter, setJobGroupFilter] = useState(JOB_GROUPS);

  const isClientDropdownVisible = () =>
    !!agencyFilter && agencyFilter.some((filter) => filter.id !== "");

  const isCampaignDropdownVisible = () =>
    !!clientFilter && clientFilter.some((filter) => filter.id !== "");

  const isJobGroupDropdownVisible = () =>
    !!campaignFilter && campaignFilter.some((filter) => filter.id !== "");

  const handleAgencyFilterChange = (selectedAgencyFilters) => {
    let selectedIds = "";
    const allOptionSelected = selectedAgencyFilters.some(
      (option) => option.id === ""
    );

    if (!allOptionSelected) {
      const selectedIdList = selectedAgencyFilters
        .map((filter) => filter.id)
        .join(",");

      selectedIds = selectedIdList;
    }

    setIsFilterUpdated(true);
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [LOOKER_FILTER_KEYS.AGENCY_ID]: selectedIds,
      [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.client?.id,
    });
    setAgencyFilter(selectedAgencyFilters);
    setClientFilter(CLIENTS);
    setCampaignFilter(CAMPAIGNS);
    setJobGroupFilter(JOB_GROUPS);
  };

  const handleClientFilterChange = (selectedClientFilters) => {
    let selectedIds = "";
    const allOptionSelected = selectedClientFilters.some(
      (option) => option.id === ""
    );

    if (!allOptionSelected) {
      const selectedIdList = selectedClientFilters
        .map((filter) => filter.id)
        .join(",");

      selectedIds = selectedIdList;
    }

    setIsFilterUpdated(true);
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [LOOKER_FILTER_KEYS.CLIENT_ID]: selectedIds,
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.client?.id,
    });
    setClientFilter(selectedClientFilters);
    setCampaignFilter(CAMPAIGNS);
    setJobGroupFilter(JOB_GROUPS);
  };

  const handleCampaignFilterChange = (selectedCampaignFilters) => {
    let selectedIds = "";
    const allOptionSelected = selectedCampaignFilters.some(
      (option) => option.id === ""
    );

    if (!allOptionSelected) {
      const selectedIdList = selectedCampaignFilters
        .map((filter) => filter.id)
        .join(",");

      selectedIds = selectedIdList;
    }

    setIsFilterUpdated(true);
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: selectedIds,
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: !!selectedIds
        ? dashboards?.campaign?.id
        : dashboards?.client?.id,
    });
    setCampaignFilter(selectedCampaignFilters);
    setJobGroupFilter(JOB_GROUPS);
  };

  const handleJobGroupFilterChange = (selectedJobGroupFilters) => {
    let selectedIds = "";
    const allOptionSelected = selectedJobGroupFilters.some(
      (option) => option.id === ""
    );

    if (!allOptionSelected) {
      const selectedIdList = selectedJobGroupFilters
        .map((filter) => filter.id)
        .join(",");

      selectedIds = selectedIdList;
    }

    setIsFilterUpdated(true);
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: selectedIds,
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: !!selectedIds
        ? dashboards?.jobGroup?.id
        : dashboards?.campaign?.id,
    });
    setJobGroupFilter(selectedJobGroupFilters);
  };

  useEffect(() => {
    if (!!lookerFilter) {
      const {
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
      } = lookerFilter;

      if (agencyId) {
        const selectedAgencyIdList = agencyId
          .split(",")
          .filter((id) => id !== "");
        const selectedOptions = agencyOptions.filter((item) =>
          selectedAgencyIdList.includes(item.id)
        );
        setAgencyFilter(
          selectedOptions.length > 0 ? selectedOptions : AGENCIES
        );
        setLastChangedFilter("agency");
      } else {
        setAgencyFilter(AGENCIES);
      }
      if (clientId) {
        const selectedClientIdList = clientId
          .split(",")
          .filter((id) => id !== "");
        const selectedOptions = clientOptions.filter((item) =>
          selectedClientIdList.includes(item.id)
        );
        setClientFilter(selectedOptions.length > 0 ? selectedOptions : CLIENTS);
        setLastChangedFilter("client");
      } else {
        setClientFilter(CLIENTS);
      }
      if (campaignId) {
        const selectedCampaignIdList = campaignId
          .split(",")
          .filter((id) => id !== "");
        const selectedOptions = campaignOptions.filter((item) =>
          selectedCampaignIdList.includes(item.id)
        );
        setCampaignFilter(
          selectedOptions.length > 0 ? selectedOptions : CAMPAIGNS
        );
        setLastChangedFilter("campaign");
      } else {
        setCampaignFilter(CAMPAIGNS);
      }
      if (jobGroupId) {
        const selectedJobGroupIdList = jobGroupId
          .split(",")
          .filter((id) => id !== "");
        const selectedOptions = jobGroupOptions.filter((item) =>
          selectedJobGroupIdList.includes(item.id)
        );
        setJobGroupFilter(
          selectedOptions.length > 0 ? selectedOptions : JOB_GROUPS
        );
        setLastChangedFilter("jobGroup");
      } else {
        setJobGroupFilter(JOB_GROUPS);
      }
    }
  }, [lookerFilter]);

  const isInstanceDropdownSubtextVisible = () => {
    const instanceDropdownSubtextVisible = agencyFilter.filter(
      (option) => option.id === ""
    ).length;
    return instanceDropdownSubtextVisible === 0;
  };

  return (
    <FilterContainer>
      <MultiSelectDropdown
        title="Instances"
        options={agencyOptions}
        selected={agencyFilter}
        onChange={handleAgencyFilterChange}
        dropdownSubtextVisible={isInstanceDropdownSubtextVisible()}
        placeholder="Search instances"
        className={
          lastChangedFilter === "agency" && "NavBarFilter__active_filter"
        }
        customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
      />
      {isClientDropdownVisible() && (
        <>
          <span style={{ color: "white" }}>/</span>
          <MultiSelectDropdown
            title="Clients"
            options={clientOptions}
            selected={clientFilter}
            onChange={handleClientFilterChange}
            dropdownSubtextVisible={true}
            placeholder="Search Clients"
            className={
              lastChangedFilter === "client" && "NavBarFilter__active_filter"
            }
            customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
          />
          {isCampaignDropdownVisible() && (
            <>
              <span style={{ color: "white" }}>/</span>
              <MultiSelectDropdown
                title="Campaigns"
                options={campaignOptions}
                selected={campaignFilter}
                onChange={handleCampaignFilterChange}
                dropdownSubtextVisible={true}
                placeholder="Search Campaigns"
                className={
                  lastChangedFilter === "campaign" &&
                  "NavBarFilter__active_filter"
                }
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              />
              {isJobGroupDropdownVisible() && (
                <>
                  <span style={{ color: "white" }}>/</span>
                  <MultiSelectDropdown
                    title="Job Groups"
                    options={jobGroupOptions}
                    selected={jobGroupFilter}
                    onChange={handleJobGroupFilterChange}
                    dropdownSubtextVisible={true}
                    placeholder="Search Job groups"
                    className={
                      lastChangedFilter === "jobGroup" &&
                      "NavBarFilter__active_filter"
                    }
                    customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                  />
                </>
              )}
            </>
          )}
        </>
      )}
    </FilterContainer>
  );
};

export default NavBarFilter;
