import React, { useMemo, useState } from "react";

import { FilterContainer } from "./styles";

import { Dropdown } from "../common";
import {
  getAgencyOptions,
  getClientOptions,
  getCampaignOptions,
  getJobGroupOptions,
} from "./helper";

import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

const NavBarFilter = ({
  hierarchyData,
  updateLookerFilter,
  dashboardIdObj,
  setChangedDashboardId,
}) => {
  const [lastChangedFilter, setLastChangedFilter] = useState("agency");

  const agencyOptions = useMemo(
    () => getAgencyOptions(hierarchyData),
    [hierarchyData]
  );

  const [agencyFilter, setAgencyFilter] = useState(agencyOptions[0]);

  const clientOptions = useMemo(
    () => getClientOptions(agencyFilter?.clients),
    [agencyFilter]
  );

  const [clientFilter, setClientFilter] = useState(clientOptions[0]);

  const campaignOptions = useMemo(
    () => getCampaignOptions(clientFilter?.campaigns),
    [clientFilter]
  );

  const [campaignFilter, setCampaignFilter] = useState(campaignOptions[0]);

  const jobGroupOptions = useMemo(
    () => getJobGroupOptions(campaignFilter?.jobGroups),
    [campaignFilter]
  );

  const [jobGroupFilter, setJobGroupFilter] = useState(jobGroupOptions[0]);

  const isClientDropdownVisible = () => agencyFilter.id !== "";

  const isCampaignDropdownVisible = () => clientFilter.id !== "";

  const isJobGroupDropdownVisible = () => campaignFilter.id !== "";

  const handleAgencyFilterChange = (option) => {
    setClientFilter(clientOptions[0]);
    setCampaignFilter(campaignOptions[0]);
    setJobGroupFilter(jobGroupOptions[0]);
    setAgencyFilter(option);
    updateLookerFilter({
      [LOOKER_FILTER_KEYS.AGENCY_ID]: option.id,
      [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
    });
    setLastChangedFilter("agency");
    setChangedDashboardId(dashboardIdObj?.client?.id);
  };

  const handleClientFilterChange = (option) => {
    setCampaignFilter(campaignOptions[0]);
    setJobGroupFilter(jobGroupOptions[0]);
    setClientFilter(option);

    updateLookerFilter({
      [LOOKER_FILTER_KEYS.CLIENT_ID]: option.id,
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
    });
    setLastChangedFilter("client");
    setChangedDashboardId(dashboardIdObj?.client?.id);
  };

  const handleCampaignFilterChange = (option) => {
    setJobGroupFilter(jobGroupOptions[0]);
    setCampaignFilter(option);

    updateLookerFilter({
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: option.id,
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
    });
    setLastChangedFilter("campaign");
    if (!!option.id) {
      setChangedDashboardId(dashboardIdObj?.campaign?.id);
    } else {
      setChangedDashboardId(dashboardIdObj?.client?.id);
    }
  };

  const handleJobGroupFilterChange = (option) => {
    setJobGroupFilter(option);
    updateLookerFilter({
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: option.id,
    });
    setLastChangedFilter("jobGroup");
    if (!!option.id) {
      setChangedDashboardId(dashboardIdObj?.jobGroup?.id);
    } else {
      setChangedDashboardId(dashboardIdObj?.campaign?.id);
    }
  };

  return (
    <FilterContainer>
      <Dropdown
        options={agencyOptions}
        selected={agencyFilter}
        onChange={handleAgencyFilterChange}
        className={
          lastChangedFilter === "agency" && "NavBarFilter__active_filter"
        }
      />
      {isClientDropdownVisible() && (
        <>
          /
          <Dropdown
            options={clientOptions}
            selected={clientFilter}
            onChange={handleClientFilterChange}
            className={
              lastChangedFilter === "client" && "NavBarFilter__active_filter"
            }
          />
          {isCampaignDropdownVisible() && (
            <>
              /
              <Dropdown
                options={campaignOptions}
                selected={campaignFilter}
                onChange={handleCampaignFilterChange}
                className={
                  lastChangedFilter === "campaign" &&
                  "NavBarFilter__active_filter"
                }
              />
              {isJobGroupDropdownVisible() && (
                <>
                  /
                  <Dropdown
                    options={jobGroupOptions}
                    selected={jobGroupFilter}
                    onChange={handleJobGroupFilterChange}
                    className={
                      lastChangedFilter === "jobGroup" &&
                      "NavBarFilter__active_filter"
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
