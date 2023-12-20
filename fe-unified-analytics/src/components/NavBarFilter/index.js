import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { FilterContainer } from "./styles";

import {
  getAgencyOptions,
  getClientOptions,
  getCampaignOptions,
  getJobGroupOptions,
} from "./helper";

import {
  EXCHANGE_VISIBILITY,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";
import MultiSelectDropdown from "../common/MultiSelectDropdown";

const DROPDOWN_ENTITY = {
  AGENCY: "agency",
  CLIENT: "client",
  CAMPAIGN: "campaign",
  JOB_GROUP: "jobGroup",
};

const NavBarFilter = ({
  hierarchyData,
  lookerFilter,
  dashboards,
  exchangeVisibility,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const [lastChangedFilter, setLastChangedFilter] = useState(
    DROPDOWN_ENTITY.AGENCY
  );

  const agencyOptions = useMemo(
    () => getAgencyOptions(hierarchyData, exchangeVisibility),
    [hierarchyData, exchangeVisibility]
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
    setLastChangedFilter(DROPDOWN_ENTITY.AGENCY);
  };

  const handleClientFilterChange = (selectedClientFilters) => {
    let selectedIds = "";
    const allClientsSelected = selectedClientFilters
      .split(",")
      .some((clientId) => clientId === "");

    if (!allClientsSelected) {
      selectedIds = selectedClientFilters;
      setLastChangedFilter(DROPDOWN_ENTITY.AGENCY);
    } else {
      setLastChangedFilter(DROPDOWN_ENTITY.CLIENT);
    }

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
      setLastChangedFilter(DROPDOWN_ENTITY.CLIENT);
    } else {
      setLastChangedFilter(DROPDOWN_ENTITY.CAMPAIGN);
    }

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
      setLastChangedFilter(DROPDOWN_ENTITY.CAMPAIGN);
    } else {
      setLastChangedFilter(DROPDOWN_ENTITY.JOB_GROUP);
    }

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
    if (
      (hierarchyData.length === 1 ||
        exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
      hierarchyData?.[0]?.clients?.length === 1 &&
      lookerFilter?.[LOOKER_FILTER_KEYS.AGENCY_ID] === "" &&
      lookerFilter?.[LOOKER_FILTER_KEYS.CLIENT_ID] === ""
    ) {
      const clientOptions = getClientOptions(
        hierarchyData?.[0]?.id,
        agencyOptions
      );
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.AGENCY_ID]: hierarchyData?.[0]?.id,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientOptions?.[1]?.id,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.client?.id,
      });
      setAgencyFilter(hierarchyData?.[0]?.id);
      setClientFilter(clientOptions?.[1]?.id);
      setCampaignFilter("");
      setJobGroupFilter("");
      setLastChangedFilter(DROPDOWN_ENTITY.CAMPAIGN);
      return;
    }

    if (
      (hierarchyData.length === 1 ||
        exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
      lookerFilter?.[LOOKER_FILTER_KEYS.AGENCY_ID] === ""
    ) {
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.AGENCY_ID]: hierarchyData?.[0]?.id,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.client?.id,
      });
      setAgencyFilter(hierarchyData?.[0]?.id);
      setClientFilter("");
      setCampaignFilter("");
      setJobGroupFilter("");
      setLastChangedFilter(DROPDOWN_ENTITY.CLIENT);
      return;
    }
  }, [
    agencyOptions,
    dashboards?.client?.id,
    exchangeVisibility,
    hierarchyData,
    lookerFilter,
    searchParams,
    setSearchParams,
  ]);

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
        const selectedAgenciesList = agencyOptions
          .filter((item) => selectedAgencyIdList.includes(item.id) && !!item.id)
          .map((agency) => agency.id);
        if (!selectedAgenciesList || selectedAgenciesList.length === 0) {
          window.location.href = window.location.origin + "/404";
        }
        const selectedAgencies = selectedAgenciesList.join(",");
        setAgencyFilter(selectedAgencies);
        setLastChangedFilter(DROPDOWN_ENTITY.AGENCY);
      } else {
        setAgencyFilter("");
      }
      if (clientId) {
        const selectedClientIdList = clientId
          .split(",")
          .filter((id) => id !== "");
        const selectedClientsList = clientOptions
          .filter((item) => selectedClientIdList.includes(item.id) && !!item.id)
          .map((client) => client.id);
        if (!selectedClientsList || selectedClientsList.length === 0) {
          window.location.href = window.location.origin + "/404";
        }
        const selectedClients = selectedClientsList.join(",");
        setClientFilter(selectedClients);
        setLastChangedFilter(DROPDOWN_ENTITY.CLIENT);
      } else {
        setClientFilter("");
      }
      if (campaignId) {
        const selectedCampaignIdList = campaignId
          .split(",")
          .filter((id) => id !== "");
        const selectedCampaignsList = campaignOptions
          .filter(
            (item) => selectedCampaignIdList.includes(item.id) && !!item.id
          )
          .map((campaign) => campaign.id);
        if (!selectedCampaignsList || selectedCampaignsList.length === 0) {
          window.location.href = window.location.origin + "/404";
        }
        const selectedCampaigns = selectedCampaignsList.join(",");
        setCampaignFilter(selectedCampaigns);
        setLastChangedFilter(DROPDOWN_ENTITY.CAMPAIGN);
      } else {
        setCampaignFilter("");
      }
      if (jobGroupId) {
        const selectedJobGroupIdList = jobGroupId
          .split(",")
          .filter((id) => id !== "");
        const selectedJobGroupsList = jobGroupOptions
          .filter(
            (item) => selectedJobGroupIdList.includes(item.id) && !!item.id
          )
          .map((jobGroup) => jobGroup.id);
        if (!selectedJobGroupsList || selectedJobGroupsList.length === 0) {
          window.location.href = window.location.origin + "/404";
        }
        const selectedJobGroups = selectedJobGroupsList.join(",");
        setJobGroupFilter(selectedJobGroups);
        setLastChangedFilter(DROPDOWN_ENTITY.JOB_GROUP);
      } else {
        setJobGroupFilter("");
      }
    }
  }, [
    lookerFilter,
    agencyOptions,
    clientOptions,
    campaignOptions,
    jobGroupOptions,
  ]);

  const isInstanceDropdownSubtextVisible = () => agencyFilter !== "";

  if (!hierarchyData) {
    return null;
  }

  const getInstanceDropdownDisplayLabel = (instanceOption) => {
    return `${instanceOption.value}${
      !!instanceOption.subAccount ? ` - ${instanceOption.subAccount}` : ""
    }`;
  };

  const isAgencyDropdownDisabled = hierarchyData.length === 1;
  const isClientDropdownDisabled =
    hierarchyData.length === 1 && hierarchyData?.[0]?.clients?.length === 1;

  return (
    <FilterContainer>
      <MultiSelectDropdown
        title="Instances"
        options={agencyOptions}
        selected={agencyFilter}
        onChange={handleAgencyFilterChange}
        dropdownSubtextVisible={isInstanceDropdownSubtextVisible()}
        displayFormatter={getInstanceDropdownDisplayLabel}
        placeholder="Search instances"
        isLastChangedFilter={
          lastChangedFilter === DROPDOWN_ENTITY.AGENCY &&
          !isAgencyDropdownDisabled
        }
        isDisabled={isAgencyDropdownDisabled}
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
            isLastChangedFilter={
              lastChangedFilter === DROPDOWN_ENTITY.CLIENT &&
              !isClientDropdownDisabled
            }
            isDisabled={isClientDropdownDisabled}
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
                isLastChangedFilter={
                  lastChangedFilter === DROPDOWN_ENTITY.CAMPAIGN
                }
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
                    isLastChangedFilter={
                      lastChangedFilter === DROPDOWN_ENTITY.JOB_GROUP
                    }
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
