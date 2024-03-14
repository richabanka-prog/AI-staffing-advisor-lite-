import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  NavbarFilterContainer,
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
  DropdownButtonText,
  SelectionText,
  LabelContainer,
  NavbarTextContainer,
} from "./styles";

import BottomModal from "../common/BottomModal";
import Icon from "../common/Icon";
import NavbarFilterDropdown from "./NavbarFilterDropdown";

import {
  getAgencyOptions,
  getClientOptions,
  getCampaignOptions,
  getJobGroupOptions,
} from "./helper";
import {
  DASHBOARD_MAP,
  EXCHANGE_VISIBILITY,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";
import { searchHierarchyData } from "../MainApp/helpers";

const DROPDOWN_ENTITY = {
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
  views = [],
  loadingStates,
  onFilterChange
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, toggleFilter] = useState(false);
  const [navFilters, setNavFilters] = useState({
    [LOOKER_FILTER_KEYS.AGENCY_ID]: "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: ""
  })
  const [searchValue, setSearchValue] = useState("");
  const [currentEntity, setCurrentEntity] = useState(LOOKER_FILTER_KEYS.AGENCY_ID)

  const agencyOptions = useMemo(
    () => getAgencyOptions(hierarchyData, exchangeVisibility),
    [hierarchyData, exchangeVisibility]
  );

  const clientOptions = useMemo(
    () => getClientOptions(navFilters[LOOKER_FILTER_KEYS.AGENCY_ID], agencyOptions),
    [navFilters, agencyOptions]
  );

  const campaignOptions = useMemo(
    () => getCampaignOptions(navFilters[LOOKER_FILTER_KEYS.CLIENT_ID], clientOptions),
    [navFilters, clientOptions]
  );

  const jobGroupOptions = useMemo(
    () => getJobGroupOptions(navFilters[LOOKER_FILTER_KEYS.CAMPAIGN_ID], campaignOptions),
    [navFilters, campaignOptions]
  );

  const isAgencyDropdownDisabled = hierarchyData?.length === 1;

  const handleSubmitAndCancel = (type = "cancel") => {
    toggleFilter(false);
    setSearchValue("");
    if (type === "submit") {
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        ...navFilters,
      });
    }
  }

  const selectedAgencyOption = agencyOptions.find(
    (agencyOption) => agencyOption.id === navFilters[LOOKER_FILTER_KEYS.AGENCY_ID]
  );

  const getBreadCrumbText = (selection) => {
    if (!selection) return ""

    const crumbs = [selectedAgencyOption?.value || ""]
    if (selection[LOOKER_FILTER_KEYS.CLIENT_ID]) {
      crumbs.push(selection[LOOKER_FILTER_KEYS.CLIENT_ID])
    } else if (currentEntity === LOOKER_FILTER_KEYS.CLIENT_ID) {
      crumbs.push(clientOptions?.find(item => item.id === navFilters[LOOKER_FILTER_KEYS.CLIENT_ID])?.value || "")
    }

    if (selection[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) {
      crumbs.push(selection[LOOKER_FILTER_KEYS.CAMPAIGN_ID])
    } else if (currentEntity === LOOKER_FILTER_KEYS.CAMPAIGN_ID) {
      crumbs.push(campaignOptions?.find(item => item.id === navFilters[LOOKER_FILTER_KEYS.CAMPAIGN_ID])?.value || "")
    }

    if (selection[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) {
      crumbs.push(selection[LOOKER_FILTER_KEYS.JOB_GROUP_ID])
    } else if (currentEntity === LOOKER_FILTER_KEYS.JOB_GROUP_ID) {
      crumbs.push(jobGroupOptions?.find(item => item.id === navFilters[LOOKER_FILTER_KEYS.JOB_GROUP_ID])?.value || "")
    }

    return crumbs.filter(Boolean).join(" / ")
  };

  const filtersMetadata = {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: {
      title: DROPDOWN_ENTITY.AGENCY,
      count: agencyOptions?.length || 0,
      options: agencyOptions,
      selected: navFilters[LOOKER_FILTER_KEYS.AGENCY_ID],
      onSelect: (opt) => {
        setNavFilters({
          [LOOKER_FILTER_KEYS.AGENCY_ID]: opt,
          [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
          [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
          [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: ""
        })
        setSearchValue("")
        if (!!opt) {
          setCurrentEntity(LOOKER_FILTER_KEYS.CLIENT_ID)
        }
      }
    },
    [LOOKER_FILTER_KEYS.CLIENT_ID]: {
      title: DROPDOWN_ENTITY.CLIENT,
      count: clientOptions?.length || 0,
      options: clientOptions,
      selected: navFilters[LOOKER_FILTER_KEYS.CLIENT_ID],
      back: LOOKER_FILTER_KEYS.AGENCY_ID,
      onSelect: (opt) => {
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.CLIENT_ID]: opt,
          [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
          [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: ""
        }))
        setSearchValue("")
        if (!!opt) {
          setCurrentEntity(LOOKER_FILTER_KEYS.CAMPAIGN_ID)
        }
      },
      onBack: () => {
        setSearchValue("")
        setCurrentEntity(ce => filtersMetadata[ce].back)
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
          [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
          [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: ""
        }))
      }
    },
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: {
      title: DROPDOWN_ENTITY.CAMPAIGN,
      count: campaignOptions?.length || 0,
      options: campaignOptions,
      selected: navFilters[LOOKER_FILTER_KEYS.CAMPAIGN_ID],
      back: LOOKER_FILTER_KEYS.CLIENT_ID,
      onSelect: (opt) => {
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: opt,
          [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: ""
        }))
        setSearchValue("")
        if (!!opt) {
          setCurrentEntity(LOOKER_FILTER_KEYS.JOB_GROUP_ID)
        }
      },
      onBack: () => {
        setSearchValue("")
        setCurrentEntity(ce => filtersMetadata[ce].back)
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
          [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: ""
        }))
      }
    },
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: {
      title: DROPDOWN_ENTITY.JOB_GROUP,
      count: jobGroupOptions?.length || 0,
      options: jobGroupOptions,
      selected: navFilters[LOOKER_FILTER_KEYS.JOB_GROUP_ID],
      back: LOOKER_FILTER_KEYS.CAMPAIGN_ID,
      onSelect: (opt) => {
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: opt
        }))
        setSearchValue("")
      },
      onBack: () => {
        setSearchValue("")
        setCurrentEntity(ce => filtersMetadata[ce].back)
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: ""
        }))
      }
    }
  }

  useEffect(() => {
    if (
      (hierarchyData?.length === 1 ||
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
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]:
          dashboards?.[DASHBOARD_MAP.client]?.id,
      });
      return;
    }

    if (
      (hierarchyData?.length === 1 ||
        exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
      lookerFilter?.[LOOKER_FILTER_KEYS.AGENCY_ID] === ""
    ) {
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.AGENCY_ID]: hierarchyData?.[0]?.id,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]:
          dashboards?.[DASHBOARD_MAP.client]?.id,
      });
      return;
    }
  }, [
    agencyOptions,
    dashboards,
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

      setNavFilters(nf => ({
        ...nf,
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
      }))

      const agencyOptions = getAgencyOptions(hierarchyData, exchangeVisibility)
      const clientOptions = getClientOptions(agencyId, agencyOptions)
      const campaignOptions = getCampaignOptions(clientId, clientOptions)
      const jobGroupOptions = getJobGroupOptions(campaignId, campaignOptions)

      if (agencyId) {
        const isAgencyOptionsValid =
          agencyOptions.length > 1 ||
          (agencyOptions.length === 1 && agencyOptions?.[0]?.id !== "");
        const selectedAgencyIdList = agencyId
          .split(",")
          .filter(Boolean);
        const selectedAgenciesList = agencyOptions
          .filter((item) => selectedAgencyIdList.includes(item.id) && !!item.id)
        if (isAgencyOptionsValid && !selectedAgenciesList?.length) {
          window.location.href = window.location.origin + "/404";
        }
      }
      if (clientId) {
        const isClientOptionsValid =
          clientOptions.length > 1 ||
          (clientOptions.length === 1 && clientOptions?.[0]?.id !== "");

        const selectedClientIdList = clientId
          .split(",")
          .filter(Boolean);
        const selectedClientsList = clientOptions
          .filter((item) => selectedClientIdList.includes(item.id) && !!item.id)
        if (isClientOptionsValid && !selectedClientsList?.length) {
          window.location.href = window.location.origin + "/404";
        }
      }
      if (campaignId && campaignOptions.length > 1) {
        const selectedCampaignIdList = campaignId
          .split(",")
          .filter(Boolean);
        const selectedCampaignsList = campaignOptions
          .filter(
            (item) => selectedCampaignIdList.includes(item.id) && !!item.id
          )
        if (!selectedCampaignsList?.length) {
          window.location.href = window.location.origin + "/404";
        }
      }
      if (jobGroupId && jobGroupOptions.length > 1) {
        const selectedJobGroupIdList = jobGroupId
          .split(",")
          .filter(Boolean);
        const selectedJobGroupsList = jobGroupOptions
          .filter(
            (item) => selectedJobGroupIdList.includes(item.id) && !!item.id
          )
        if (!selectedJobGroupsList?.length) {
          window.location.href = window.location.origin + "/404";
        }
      }
    }
  }, [lookerFilter, hierarchyData, exchangeVisibility]);

  useEffect(() => {
    if (isFilterOpen) {
      const {
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
      } = lookerFilter;

      setNavFilters(nf => ({
        ...nf,
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
      }))

      if (!agencyId) {
        setCurrentEntity(LOOKER_FILTER_KEYS.AGENCY_ID)
      } else if (!clientId) {
        setCurrentEntity(LOOKER_FILTER_KEYS.CLIENT_ID)
      } else if (!campaignId) {
        setCurrentEntity(LOOKER_FILTER_KEYS.CAMPAIGN_ID)
      } else {
        setCurrentEntity(LOOKER_FILTER_KEYS.JOB_GROUP_ID)
      }

    }
  }, [isFilterOpen, lookerFilter])

  const selection = searchHierarchyData(hierarchyData, Object.fromEntries([...searchParams]))
  const selectionText = Object.values(selection?.name || {})?.filter(Boolean)?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || ""
  const selectionBreadcrumb = selection?.name[LOOKER_FILTER_KEYS.AGENCY_ID] || "All instances"
  const selectionLive = searchHierarchyData(hierarchyData, navFilters)
  const selectionBreadcrumbMobile = getBreadCrumbText(selectionLive?.name)

  const entityDropdownOptions = (() => {
    if (!!searchValue) {
      return filtersMetadata[currentEntity]?.options?.filter(item => item.title.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())) || []
    }
    return filtersMetadata[currentEntity]?.options || []
  })()

  if (!hierarchyData) {
    return null;
  }

  return (
    <NavbarFilterContainer>
      <NavbarTextContainer>
        <SelectionText>{selectionText}</SelectionText>
        <LabelContainer
          onClick={() => toggleFilter(!isFilterOpen)}
          isOpen={isFilterOpen}
        >
          <Icon name="navbar-filter" alt="saved reports" />
          {selectionBreadcrumb}
          <Icon name="arrow-left" alt="arrow" className="SelectView__arrow" />
        </LabelContainer>
      </NavbarTextContainer>
      {
        isFilterOpen && (
          <NavbarFilterDropdown
            metadata={Object.values(filtersMetadata || {})}
            onSubmit={() => handleSubmitAndCancel("submit")}
            onClose={() => {
              console.log("nav filter dropdown close")
              toggleFilter(false)
            }}
            views={views}
            loadingStates={loadingStates}
            onFilterChange={(opt, payload) => {
              if (opt === "select") {
                toggleFilter(false)
              }
              onFilterChange(opt, payload)
            }}
          />
        )
      }
      <MultiSelectDropdownContainerMobileView>
        <DropdownButton onClick={() => toggleFilter(true)}>
          <DropdownButtonText>
            {" "}
            {selectedAgencyOption?.value}
          </DropdownButtonText>
          {!isAgencyDropdownDisabled && (
            <Icon
              name="arrow-down-solid"
              style={{
                transform: isFilterOpen ? "rotateX(180deg)" : "initial",
                filter: "invert(75%)",
              }}
            />
          )}
        </DropdownButton>
        {isFilterOpen && (
          <BottomModal
            isOpen={isFilterOpen}
            onClose={handleSubmitAndCancel}
            style={{ height: "550px" }}
          >
            <DropdownSearch>
              <Icon name="search" className="SearchImg" />
              <SearchInput
                type="text"
                placeholder="Search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </DropdownSearch>
            <DropdownOptionsContainer>
              <BreadCrumbContainer>
                {currentEntity !== LOOKER_FILTER_KEYS.AGENCY_ID && (
                  <Icon
                    name="arrow-left"
                    onClick={filtersMetadata[currentEntity]?.onBack}
                    style={{ cursor: "pointer" }}
                  />
                )}{" "}
                <BreadCrumbText>{selectionBreadcrumbMobile}</BreadCrumbText>
              </BreadCrumbContainer>
              <EntityTextContainer>
                {filtersMetadata?.[currentEntity].title || ""} (
                {filtersMetadata?.[currentEntity].count || ""})
              </EntityTextContainer>
              <DropdownOptionListContainer>
                {entityDropdownOptions.map((dropdownOption) => (
                  <DropdownOption
                    key={dropdownOption.id}
                    onClick={() => filtersMetadata?.[currentEntity]?.onSelect(dropdownOption.id)}
                    isSelected={dropdownOption?.id === navFilters[currentEntity]}
                  >
                    <DropdownLabel>{dropdownOption.value}</DropdownLabel>
                    <span>
                      <Icon name="arrow-right" style={{ cursor: "pointer" }} />
                    </span>
                  </DropdownOption>
                ))}
              </DropdownOptionListContainer>
            </DropdownOptionsContainer>
            <ApplyButton onClick={() => handleSubmitAndCancel("submit")}>Apply</ApplyButton>
          </BottomModal>
        )}
      </MultiSelectDropdownContainerMobileView>
    </NavbarFilterContainer>
  );
};

export default NavBarFilter;
