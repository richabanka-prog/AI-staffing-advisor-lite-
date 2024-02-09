import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  FilterContainer,
  MultiSelectDropdownContainer,
  MultiSelectDropdownContainerMobileView,
  DropdownButton,
  DropdownSearch,
  SearchInput,
  DropdownOptionsContainer,
  BreadCrumbContainer,
  BreadCrumbText,
  EntityTextContainer,
  DropdownOptionListContainer,
  DropdownOption,
  DropdownLabel,
  ApplyButton,
} from "./styles";
import BottomModal from "../common/BottomModal";

import {
  getAgencyOptions,
  getClientOptions,
  getCampaignOptions,
  getJobGroupOptions,
} from "./helper";

import {
  DEVICE_SIZES_PX,
  EXCHANGE_VISIBILITY,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";
import MultiSelectDropdown from "../common/MultiSelectDropdown";
import { Icon } from "../common";

const DROPDOWN_ENTITY = {
  AGENCY: "agency",
  CLIENT: "client",
  CAMPAIGN: "campaign",
  JOB_GROUP: "jobGroup",
};

const DROPDOWN_ENTITY_PLURAL = {
  AGENCY: "Accounts",
  CLIENT: "Clients",
  CAMPAIGN: "Campaigns",
  JOB_GROUP: "Job Groups",
};

const NavBarFilter = ({
  hierarchyData,
  lookerFilter,
  dashboards,
  exchangeVisibility,
}) => {
  const [isOpen, setIsOpen] = useState(false);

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

  const [searchValue, setSearchValue] = useState("");
  const [currentEntity, setCurrentEntity] = useState(DROPDOWN_ENTITY.AGENCY);
  const [entityDropdownOptions, setEntityDropdownOptions] =
    useState(agencyOptions);
  const [filteredEntityDropdownOptions, setFilteredEntityDropdownOptions] =
    useState(agencyOptions);

  const [mobileViewNavigationFilter, setMobileViewNavigationFilter] = useState({
    ...Object.fromEntries([...searchParams]),
  });

  const handleInputChange = (e) => {
    setSearchValue(e.target.value);

    if (!e.target.value) {
      setFilteredEntityDropdownOptions(entityDropdownOptions);
    }

    const filteredEntitiyDropdownOptions = entityDropdownOptions.filter(
      (option) =>
        option.value.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setFilteredEntityDropdownOptions(filteredEntitiyDropdownOptions);
  };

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

    setLastChangedFilter(DROPDOWN_ENTITY.AGENCY);

    if (window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.AGENCY_ID]: selectedIds,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.client?.id,
      });
    } else {
      setMobileViewNavigationFilter({
        ...mobileViewNavigationFilter,
        [LOOKER_FILTER_KEYS.AGENCY_ID]: selectedIds,
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.client?.id,
      });
    }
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

    if (window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.CLIENT_ID]: selectedIds,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.client?.id,
      });
    } else {
      setMobileViewNavigationFilter({
        ...mobileViewNavigationFilter,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: selectedIds,
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.client?.id,
      });
    }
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

    if (window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: selectedIds,
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: !!selectedIds
          ? dashboards?.campaign?.id
          : dashboards?.client?.id,
      });
    } else {
      setMobileViewNavigationFilter({
        ...mobileViewNavigationFilter,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: selectedIds,
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: !!selectedIds
          ? dashboards?.campaign?.id
          : dashboards?.client?.id,
      });
    }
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

    if (window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: selectedIds,
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: !!selectedIds
          ? dashboards?.jobGroup?.id
          : dashboards?.campaign?.id,
      });
    } else {
      setMobileViewNavigationFilter({
        ...mobileViewNavigationFilter,
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: selectedIds,
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: !!selectedIds
          ? dashboards?.jobGroup?.id
          : dashboards?.campaign?.id,
      });
    }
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
        const isAgencyOptionsValid =
          agencyOptions.length > 1 ||
          (agencyOptions.length === 1 && agencyOptions?.[0]?.id !== "");
        const selectedAgencyIdList = agencyId
          .split(",")
          .filter((id) => id !== "");
        const selectedAgenciesList = agencyOptions
          .filter((item) => selectedAgencyIdList.includes(item.id) && !!item.id)
          .map((agency) => agency.id);
        if (
          isAgencyOptionsValid &&
          (!selectedAgenciesList || selectedAgenciesList.length === 0)
        ) {
          window.location.href = window.location.origin + "/404";
        }
        const selectedAgencies = selectedAgenciesList.join(",");
        setAgencyFilter(selectedAgencies);
        setLastChangedFilter(DROPDOWN_ENTITY.AGENCY);
      } else {
        setAgencyFilter("");
      }
      if (clientId) {
        const isClientOptionsValid =
          clientOptions.length > 1 ||
          (clientOptions.length === 1 && clientOptions?.[0]?.id !== "");

        const selectedClientIdList = clientId
          .split(",")
          .filter((id) => id !== "");
        const selectedClientsList = clientOptions
          .filter((item) => selectedClientIdList.includes(item.id) && !!item.id)
          .map((client) => client.id);
        if (
          isClientOptionsValid &&
          (!selectedClientsList || selectedClientsList.length === 0)
        ) {
          window.location.href = window.location.origin + "/404";
        }
        const selectedClients = selectedClientsList.join(",");
        setClientFilter(selectedClients);
        setLastChangedFilter(DROPDOWN_ENTITY.CLIENT);
      } else {
        setClientFilter("");
      }
      if (campaignId && campaignOptions.length > 1) {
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
      if (jobGroupId && jobGroupOptions.length > 1) {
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

  const isAgencyDropdownDisabled = hierarchyData.length === 1;
  const isClientDropdownDisabled =
    hierarchyData.length === 1 && hierarchyData?.[0]?.clients?.length === 1;

  const handleApply = () => {
    setIsOpen(false);
    setSearchValue("");
    setCurrentEntity(DROPDOWN_ENTITY.AGENCY);
    setEntityDropdownOptions(agencyOptions);
    setFilteredEntityDropdownOptions(agencyOptions);
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      ...mobileViewNavigationFilter,
    });
    setMobileViewNavigationFilter(mobileViewNavigationFilter);
  };

  const handleModalClose = () => {
    setIsOpen(false);
    setSearchValue("");
    setCurrentEntity(DROPDOWN_ENTITY.AGENCY);
    setEntityDropdownOptions(agencyOptions);
    setFilteredEntityDropdownOptions(agencyOptions);
    setMobileViewNavigationFilter({
      ...Object.fromEntries([...searchParams]),
    });
  };

  const selectedAgencyOption = agencyOptions.find(
    (agencyOption) => agencyOption.id === agencyFilter
  );

  const selectedClientOption = clientOptions.find(
    (clientOption) => clientOption.id === clientFilter
  );

  const selectedCampaignOption = campaignOptions.find(
    (campaignOption) => campaignOption.id === campaignFilter
  );

  const selectedJobGroupOption = jobGroupOptions.find(
    (jobGroupOption) => jobGroupOption.id === jobGroupFilter
  );

  const getBreadCrumbText = () => {
    if (currentEntity === DROPDOWN_ENTITY.CLIENT) {
      const selectedAgencyOption = agencyOptions.find(
        (agencyOption) =>
          agencyOption.id ===
          (mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "")
      );
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );

      const selectedClientOption = clientOptions.find(
        (clientOption) =>
          clientOption.id ===
          (mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "")
      );
      return [selectedAgencyOption, selectedClientOption]
        .map((option) => option.value)
        .join("/ ");
    } else if (currentEntity === DROPDOWN_ENTITY.CAMPAIGN) {
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );

      const campaignOptions = getCampaignOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
        clientOptions
      );

      const selectedAgencyOption = agencyOptions.find(
        (agencyOption) =>
          agencyOption.id ===
          (mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "")
      );
      const selectedClientOption = clientOptions.find(
        (clientOption) =>
          clientOption.id ===
          (mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "")
      );
      const selectedCampaignOption = campaignOptions.find(
        (campaignOption) =>
          campaignOption.id ===
          (mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "")
      );
      return [
        selectedAgencyOption,
        selectedClientOption,
        selectedCampaignOption,
      ]
        .map((option) => option.value)
        .join("/ ");
    } else if (currentEntity === DROPDOWN_ENTITY.JOB_GROUP) {
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );

      const campaignOptions = getCampaignOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
        clientOptions
      );

      const jobGroupOptions = getJobGroupOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
        campaignOptions
      );

      const selectedAgencyOption = agencyOptions.find(
        (agencyOption) =>
          agencyOption.id ===
          (mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "")
      );
      const selectedClientOption = clientOptions.find(
        (clientOption) =>
          clientOption.id ===
          (mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "")
      );
      const selectedCampaignOption = campaignOptions.find(
        (campaignOption) =>
          campaignOption.id ===
          (mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "")
      );
      const selectedJobGroupOption = jobGroupOptions.find(
        (jobGroupOption) =>
          jobGroupOption.id ===
          (mobileViewNavigationFilter[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "")
      );

      return [
        selectedAgencyOption,
        selectedClientOption,
        selectedCampaignOption,
        selectedJobGroupOption,
      ]
        .map((option) => option.value)
        .join("/ ");
    } else if (currentEntity === DROPDOWN_ENTITY.AGENCY) {
      return selectedAgencyOption.value;
    }
  };

  const handleDropdownOpen = () => {
    if (!!selectedCampaignOption.id || !!selectedJobGroupOption.id) {
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );

      const campaignOptions = getCampaignOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
        clientOptions
      );

      const jobGroupOptions = getJobGroupOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
        campaignOptions
      );

      setCurrentEntity(DROPDOWN_ENTITY.JOB_GROUP);
      setEntityDropdownOptions(jobGroupOptions);
      setFilteredEntityDropdownOptions(jobGroupOptions);
    } else if (!!selectedClientOption.id) {
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );

      const campaignOptions = getCampaignOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
        clientOptions
      );
      setCurrentEntity(DROPDOWN_ENTITY.CAMPAIGN);
      setEntityDropdownOptions(campaignOptions);
      setFilteredEntityDropdownOptions(campaignOptions);
    } else if (!!selectedAgencyOption.id) {
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );
      setCurrentEntity(DROPDOWN_ENTITY.CLIENT);
      setEntityDropdownOptions(clientOptions);
      setFilteredEntityDropdownOptions(clientOptions);
    } else {
      setCurrentEntity(DROPDOWN_ENTITY.AGENCY);
      setEntityDropdownOptions(agencyOptions);
      setFilteredEntityDropdownOptions(agencyOptions);
    }
    setIsOpen(true);
  };

  const handleBackStage = () => {
    setSearchValue("");
    if (currentEntity === DROPDOWN_ENTITY.CLIENT) {
      setCurrentEntity(DROPDOWN_ENTITY.AGENCY);
      setEntityDropdownOptions(agencyOptions);
      setFilteredEntityDropdownOptions(agencyOptions);
      setMobileViewNavigationFilter({
        ...mobileViewNavigationFilter,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
      });
    } else if (currentEntity === DROPDOWN_ENTITY.CAMPAIGN) {
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );

      setCurrentEntity(DROPDOWN_ENTITY.CLIENT);
      setEntityDropdownOptions(clientOptions);
      setFilteredEntityDropdownOptions(clientOptions);
      setMobileViewNavigationFilter({
        ...mobileViewNavigationFilter,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
      });
    } else if (currentEntity === DROPDOWN_ENTITY.JOB_GROUP) {
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );

      const campaignOptions = getCampaignOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
        clientOptions
      );

      setCurrentEntity(DROPDOWN_ENTITY.CAMPAIGN);
      setEntityDropdownOptions(campaignOptions);
      setFilteredEntityDropdownOptions(campaignOptions);
      setMobileViewNavigationFilter({
        ...mobileViewNavigationFilter,
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
      });
    }
  };

  const getCurrentEntityDropdownName = () => {
    if (currentEntity === DROPDOWN_ENTITY.CLIENT) {
      return DROPDOWN_ENTITY_PLURAL.CLIENT;
    } else if (currentEntity === DROPDOWN_ENTITY.CAMPAIGN) {
      return DROPDOWN_ENTITY_PLURAL.CAMPAIGN;
    } else if (currentEntity === DROPDOWN_ENTITY.JOB_GROUP) {
      return DROPDOWN_ENTITY_PLURAL.JOB_GROUP;
    } else {
      return DROPDOWN_ENTITY_PLURAL.AGENCY;
    }
  };

  const getCurrentEntityDropdownCount = () => {
    if (currentEntity === DROPDOWN_ENTITY.CLIENT) {
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );

      return clientOptions.length;
    } else if (currentEntity === DROPDOWN_ENTITY.CAMPAIGN) {
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );

      const campaignOptions = getCampaignOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
        clientOptions
      );
      return campaignOptions.length;
    } else if (currentEntity === DROPDOWN_ENTITY.JOB_GROUP) {
      const clientOptions = getClientOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
        agencyOptions
      );

      const campaignOptions = getCampaignOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
        clientOptions
      );

      const jobGroupOptions = getJobGroupOptions(
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
        campaignOptions
      );
      return jobGroupOptions.length;
    } else {
      return agencyOptions.length;
    }
  };

  const handleSelectEntityDropdown = (selectedOption) => {
    if (selectedOption === "") {
      return;
    }

    setSearchValue("");
    if (currentEntity === DROPDOWN_ENTITY.CLIENT) {
      handleClientFilterChange(selectedOption.id);
      if (!!selectedOption.id) {
        const clientOptions = getClientOptions(
          mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
          agencyOptions
        );

        const campaignOptions = getCampaignOptions(
          selectedOption?.id,
          clientOptions
        );

        setCurrentEntity(DROPDOWN_ENTITY.CAMPAIGN);
        console.log("clientOptions", campaignOptions);
        setEntityDropdownOptions(campaignOptions);
        setFilteredEntityDropdownOptions(campaignOptions);
      }
    } else if (currentEntity === DROPDOWN_ENTITY.CAMPAIGN) {
      handleCampaignFilterChange(selectedOption.id);
      if (!!selectedOption.id) {
        const clientOptions = getClientOptions(
          mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || "",
          agencyOptions
        );

        const campaignOptions = getCampaignOptions(
          mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
          clientOptions
        );

        const jobGroupOptions = getJobGroupOptions(
          selectedOption?.id || "",
          campaignOptions
        );

        setCurrentEntity(DROPDOWN_ENTITY.JOB_GROUP);
        console.log("campaignOptions", jobGroupOptions);
        setEntityDropdownOptions(jobGroupOptions);
        setFilteredEntityDropdownOptions(jobGroupOptions);
      }
    } else if (currentEntity === DROPDOWN_ENTITY.JOB_GROUP) {
      handleJobGroupFilterChange(selectedOption.id);
    } else if (currentEntity === DROPDOWN_ENTITY.AGENCY) {
      handleAgencyFilterChange(selectedOption.id);
      if (!!selectedOption.id) {
        const clientOptions = getClientOptions(
          selectedOption?.id,
          agencyOptions
        );

        setCurrentEntity(DROPDOWN_ENTITY.CLIENT);
        console.log("agencyOptions", clientOptions);
        setEntityDropdownOptions(clientOptions);
        setFilteredEntityDropdownOptions(clientOptions);
      }
    }
  };

  const checkIfSelected = (dropdownOption) => {
    if (currentEntity === DROPDOWN_ENTITY.CLIENT) {
      return (
        dropdownOption.id ===
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CLIENT_ID] || ""
      );
    } else if (currentEntity === DROPDOWN_ENTITY.CAMPAIGN) {
      return (
        dropdownOption.id ===
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || ""
      );
    } else if (currentEntity === DROPDOWN_ENTITY.JOB_GROUP) {
      return (
        dropdownOption.id ===
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || ""
      );
    } else {
      return (
        dropdownOption.id ===
        mobileViewNavigationFilter[LOOKER_FILTER_KEYS.AGENCY_ID] || ""
      );
    }
  };

  console.log('isOpen', isOpen)

  console.log("filteredEntityDropdownOptions", filteredEntityDropdownOptions);

  return (
    <FilterContainer>
      <MultiSelectDropdownContainer>
        <MultiSelectDropdown
          title="Instances"
          options={agencyOptions}
          selected={agencyFilter}
          onChange={handleAgencyFilterChange}
          dropdownSubtextVisible={isInstanceDropdownSubtextVisible()}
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
      </MultiSelectDropdownContainer>
      <MultiSelectDropdownContainerMobileView>
        <DropdownButton onClick={handleDropdownOpen}>
          {selectedAgencyOption?.value}{" "}
          {!isAgencyDropdownDisabled && (
            <Icon
              name="arrow-down-solid"
              style={{
                transform: isOpen ? "rotateX(180deg)" : "initial",
                filter: "invert(75%)",
              }}
            />
          )}
        </DropdownButton>
        {isOpen && (
          <BottomModal isOpen={isOpen} onClose={handleModalClose}>
            <DropdownSearch>
              <Icon name="search" className="SearchImg" />
              <SearchInput
                type="text"
                placeholder="Search"
                value={searchValue}
                onChange={handleInputChange}
              />
            </DropdownSearch>
            <DropdownOptionsContainer>
              <BreadCrumbContainer>
                {!!selectedAgencyOption?.id && (
                  <Icon
                    name="arrow-left"
                    onClick={handleBackStage}
                    style={{ cursor: "pointer" }}
                  />
                )}{" "}
                <BreadCrumbText>{getBreadCrumbText()}</BreadCrumbText>
              </BreadCrumbContainer>
              <EntityTextContainer>
                {getCurrentEntityDropdownName()} (
                {getCurrentEntityDropdownCount()})
              </EntityTextContainer>
              <DropdownOptionListContainer>
                {filteredEntityDropdownOptions.map((dropdownOption) => (
                  <DropdownOption
                    key={dropdownOption.id}
                    onClick={() => handleSelectEntityDropdown(dropdownOption)}
                    isSelected={checkIfSelected(dropdownOption)}
                  >
                    <DropdownLabel>{dropdownOption.value}</DropdownLabel>
                    <span>
                      <Icon name="arrow-right" style={{ cursor: "pointer" }} />
                    </span>
                  </DropdownOption>
                ))}
              </DropdownOptionListContainer>
            </DropdownOptionsContainer>
            {currentEntity === DROPDOWN_ENTITY.JOB_GROUP && (
              <ApplyButton onClick={handleModalClose}>Apply</ApplyButton>
            )}
          </BottomModal>
        )}
      </MultiSelectDropdownContainerMobileView>
    </FilterContainer>
  );
};

export default NavBarFilter;
