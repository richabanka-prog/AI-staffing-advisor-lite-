import React, { useMemo, useState } from "react";

import { FilterContainer } from "./styles";

import { Dropdown } from "../common";
import {
  getAgencyOptions,
  getClientOptions,
  getCampaignOptions,
  getJobGroupOptions,
} from "./helper";

const NavBarFilter = ({ hierarchyData, updateLookerFilter }) => {
  const agencyOptions = useMemo(
    () => getAgencyOptions(hierarchyData),
    [hierarchyData]
  );

  const [companyFilter, setCompanyFilter] = useState(agencyOptions[0]);

  const clientOptions = useMemo(
    () => getClientOptions(companyFilter?.clients),
    [companyFilter]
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

  const isClientDropdownVisible = () => companyFilter.id !== "";

  const isCampaignDropdownVisible = () => clientFilter.id !== "";

  const isJobGroupDropdownVisible = () => campaignFilter.id !== "";

  const handleCompanyFilterChange = (option) => {
    setClientFilter(clientOptions[0]);
    setCampaignFilter(campaignOptions[0]);
    setJobGroupFilter(jobGroupOptions[0]);
    setCompanyFilter(option);
    updateLookerFilter({
      agencyId: option.id,
      clientId: "",
      campaignId: "",
      jobgroupId: "",
    });
  };

  const handleClientFilterChange = (option) => {
    setCampaignFilter(campaignOptions[0]);
    setJobGroupFilter(jobGroupOptions[0]);
    setClientFilter(option);
    updateLookerFilter({
      clientId: option.id,
      campaignId: "",
      jobgroupId: "",
    });
  };

  const handleCampaignFilterChange = (option) => {
    setJobGroupFilter(jobGroupOptions[0]);
    setCampaignFilter(option);
    updateLookerFilter({
      campaignId: option.id,
      jobgroupId: "",
    });
  };

  const handleJobGroupFilterChange = (option) => {
    setJobGroupFilter(option);
    updateLookerFilter({
      jobgroupId: option.id,
    });
  };

  return (
    <FilterContainer>
      <Dropdown
        options={agencyOptions}
        selected={companyFilter}
        onChange={handleCompanyFilterChange}
        className="NavBarFilter__company-filter"
      />
      {isClientDropdownVisible() && (
        <>
          /
          <Dropdown
            options={clientOptions}
            selected={clientFilter}
            onChange={handleClientFilterChange}
            className="NavBarFilter__client-filter"
          />
          {isCampaignDropdownVisible() && (
            <>
              /
              <Dropdown
                options={campaignOptions}
                selected={campaignFilter}
                onChange={handleCampaignFilterChange}
                className="NavBarFilter__campaign-filter"
              />
              {isJobGroupDropdownVisible() && (
                <>
                  /
                  <Dropdown
                    options={jobGroupOptions}
                    selected={jobGroupFilter}
                    onChange={handleJobGroupFilterChange}
                    className="NavBarFilter__job-group-filter"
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
