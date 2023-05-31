import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { FilterContainer } from "./styles";

import {
  getAgencyOptions,
  getClientOptions,
  getCampaignOptions,
  getJobGroupOptions,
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

  const [agencyFilter, setAgencyFilter] = useState("");
  const [clientFilter, setClientFilter] = useState("");
  const [campaignFilter, setCampaignFilter] = useState("");
  const [jobGroupFilter, setJobGroupFilter] = useState("");

  const clientOptions = useMemo(
    () => getClientOptions(agencyFilter, agencyOptions),
    [agencyFilter, agencyOptions]
  );

  const campaignOptions = useMemo(
    () => getCampaignOptions(clientFilter, clientOptions),
    [clientFilter, clientOptions]
  );

  const jobGroupOptions = useMemo(
    () => getJobGroupOptions(campaignFilter, campaignOptions),
    [campaignFilter, campaignOptions]
  );

  const isClientDropdownVisible = () => !!agencyFilter;

  const isCampaignDropdownVisible = () => !!clientFilter;

  const isJobGroupDropdownVisible = () => !!campaignFilter;

  const handleAgencyFilterChange = (selectedAgencyFilters) => {
    let selectedIds = "";
    const allAgenciesSelected = selectedAgencyFilters
      .split(",")
      .some((agencyId) => agencyId === "");

    if (!allAgenciesSelected) {
      selectedIds = selectedAgencyFilters;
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
    setClientFilter("");
    setCampaignFilter("");
    setJobGroupFilter("");
  };

  const handleClientFilterChange = (selectedClientFilters) => {
    let selectedIds = "";
    const allClientsSelected = selectedClientFilters
      .split(",")
      .some((clientId) => clientId === "");

    if (!allClientsSelected) {
      selectedIds = selectedClientFilters;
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
    setCampaignFilter("");
    setJobGroupFilter("");
  };

  const handleCampaignFilterChange = (selectedCampaignFilters) => {
    let selectedIds = "";
    const allCampaignsSelected = selectedCampaignFilters
      .split(",")
      .some((campaignId) => campaignId === "");

    if (!allCampaignsSelected) {
      selectedIds = selectedCampaignFilters;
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
    setJobGroupFilter("");
  };

  const handleJobGroupFilterChange = (selectedJobGroupFilters) => {
    let selectedIds = "";
    const allJobGroupsSelected = selectedJobGroupFilters
      .split(",")
      .some((jobGroupId) => jobGroupId === "");

    if (!allJobGroupsSelected) {
      selectedIds = selectedJobGroupFilters;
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
        const selectedAgencies = agencyOptions
          .filter((item) => selectedAgencyIdList.includes(item.id) && !!item.id)
          .map((agency) => agency.id)
          .join(",");
        setAgencyFilter(selectedAgencies);
        setLastChangedFilter("agency");
      } else {
        setAgencyFilter("");
      }
      if (clientId) {
        const selectedClientIdList = clientId
          .split(",")
          .filter((id) => id !== "");
        const selectedClients = clientOptions
          .filter((item) => selectedClientIdList.includes(item.id) && !!item.id)
          .map((client) => client.id)
          .join(",");
        setClientFilter(selectedClients);
        setLastChangedFilter("client");
      } else {
        setClientFilter("");
      }
      if (campaignId) {
        const selectedCampaignIdList = campaignId
          .split(",")
          .filter((id) => id !== "");
        const selectedCampaigns = campaignOptions
          .filter(
            (item) => selectedCampaignIdList.includes(item.id) && !!item.id
          )
          .map((campaign) => campaign.id)
          .join(",");
        setCampaignFilter(selectedCampaigns);
        setLastChangedFilter("campaign");
      } else {
        setCampaignFilter("");
      }
      if (jobGroupId) {
        const selectedJobGroupIdList = jobGroupId
          .split(",")
          .filter((id) => id !== "");
        const selectedJobGroups = jobGroupOptions
          .filter(
            (item) => selectedJobGroupIdList.includes(item.id) && !!item.id
          )
          .map((jobGroup) => jobGroup.id)
          .join(",");
        setJobGroupFilter(selectedJobGroups);
        setLastChangedFilter("jobGroup");
      } else {
        setJobGroupFilter("");
      }
    }
  }, [
    lookerFilter,
    agencyOptions,
    clientOptions,
    jobGroupOptions,
    campaignOptions,
  ]);

  const isInstanceDropdownSubtextVisible = () => {
    const allInstanceSelected = agencyFilter
      .split(",")
      .some((id) => id === "").length;
    return !allInstanceSelected;
  };

  if (!hierarchyData) {
    return null;
  }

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
