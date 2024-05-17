import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  NavbarFilterContainer,
  SelectionText,
  LabelContainer,
  NavbarTextContainer,
} from "./styles";

import Icon from "../common/Icon";
import NavbarFilterDropdown from "./NavbarFilterDropdown";
import NavbarFilterMobile from "./Mobile";
import FilterChangeModal from "./FilterChangeModal";
import ProductSelection from "./ProductSelection";

import {
  getAgencyOptions,
  getClientOptions,
  getCampaignOptions,
  getJobGroupOptions,
  searchHierarchyAndViews,
  DROPDOWN_ENTITY,
  getAccounts,
  getSubAccounts,
  getSites,
} from "./helper";
import {
  DASHBOARD_MAP,
  DEVICE_SIZES_PX,
  EXCHANGE_VISIBILITY,
  LOOKER_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../constants/AppConstants";
import { searchHierarchyData } from "../../utils/helpers";
import { hasFilterLevelChanged } from "../MainApp/helpers"
import useDebounce from "../../utils/useDebounce";
import Mixpanel from "../../services/MixPanel";
import FilterChangeModal from "./FilterChangeModal";
import { CRM_ROUTE, MARKET_INSIGHTS_ROUTE } from "../../constants/AppRoutes";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";

const NavBarFilter = ({
  // hierarchyData,
  // lookerFilter,
  // dashboards,
  // exchangeVisibility,
  // views = [],
  loadingStates,
  onFilterChange
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const {
    dashboards,
    hierarchy,
    views,
    exchangeVisibility
  } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
    hierarchy: state.hierarchy,
    views: state.views,
    exchangeVisibility: state.exchangeVisibility
  })))

  const {
    globalFilters
  } = useGlobalFiltersStore()

  const [isWebFilterOpen, toggleWebFilter] = useState(false);
  const [isMobileFilterOpen, toggleMobileFilter] = useState(false);
  const [navFilters, setNavFilters] = useState({
    [LOOKER_FILTER_KEYS.ACCOUNT_ID]: "",
    [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
    [LOOKER_FILTER_KEYS.AGENCY_ID]: "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: ""
  })
  const [searchValue, setSearchValue] = useState("");
  const debouncedInputValue = useDebounce(searchValue, 500);
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, toggleSearching] = useState(false)
  const [currentEntity, setCurrentEntity] = useState(LOOKER_FILTER_KEYS.AGENCY_ID)
  const [isFilterChangeModalOpen, toggleFilterChangeModal] = useState(false)

  const accountOptions = useMemo(() => {
    return getAccounts(hierarchy)
  }, [hierarchy])

  const subAccountOptions = useMemo(() => {
    return getSubAccounts(navFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID], accountOptions)
  }, [accountOptions, navFilters])

  const siteOptions = useMemo(() => {
    return getSites(navFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID], subAccountOptions)
  }, [subAccountOptions, navFilters])

  const agencyOptions = useMemo(
    () => getAgencyOptions(hierarchy, exchangeVisibility),
    [hierarchy, exchangeVisibility]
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

  const handleSubmitAndCancel = (toggleFilter, type = "cancel", forceSubmit = false) => {
    toggleFilter(false);
    setSearchValue("");
    if (type === "submit") {
      const params = Object.fromEntries([...searchParams])
      let updatedSearchParams = {
        ...params,
        ...navFilters,
      };

      const hasLevelChanged = hasFilterLevelChanged(params, navFilters)
      if (hasLevelChanged && !!params[LOOKER_FILTER_KEYS.FILTER_ID] && !forceSubmit) {
        toggleFilterChangeModal(true)
        return
      }

      const selections = searchHierarchyData(hierarchy, updatedSearchParams)

      Mixpanel.trackEvent("Navigation Filter Action", {
        ...(!!selections?.name?.[LOOKER_FILTER_KEYS.AGENCY_ID] && {
          [MIXPANEL_ATTRIBUTES_KEY.INSTANCE_NAME]: selections.name[LOOKER_FILTER_KEYS.AGENCY_ID],
        }),
        ...(!!selections?.name?.[LOOKER_FILTER_KEYS.CLIENT_ID] && {
          [MIXPANEL_ATTRIBUTES_KEY.CLIENT_NAME]: !!selections.name[LOOKER_FILTER_KEYS.CLIENT_ID],
        }),
        ...(!!selections?.name?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] && {
          [MIXPANEL_ATTRIBUTES_KEY.CAMPAIGN_NAME]: !!selections.name[LOOKER_FILTER_KEYS.CAMPAIGN_ID],
        }),
        ...(!!selections?.name?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] && {
          [MIXPANEL_ATTRIBUTES_KEY.JOB_GROUP_NAME]: !!selections.name[LOOKER_FILTER_KEYS.JOB_GROUP_ID]
        }),
      });
      if (!!forceSubmit) {
        delete updatedSearchParams[LOOKER_FILTER_KEYS.FILTER_ID]
      }
      setSearchParams(updatedSearchParams);
    }
  };

  const selectedAgencyOption = agencyOptions.find(
    (agencyOption) => agencyOption.id === navFilters[LOOKER_FILTER_KEYS.AGENCY_ID]
  );

  const selectedAccountOption = accountOptions.find(
    (accountOption) => accountOption.id === navFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]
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

  const careerSiteFiltersMetadata = {
    [LOOKER_FILTER_KEYS.ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.ACCOUNTS,
      count: accountOptions?.length || 0,
      options: accountOptions,
      selected: navFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID],
      onSelect: (opt) => {
        setNavFilters({
          [LOOKER_FILTER_KEYS.ACCOUNT_ID]: opt,
          [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
          [LOOKER_FILTER_KEYS.SITE_ID]: ""
        })
        setSearchValue("")
        if (!!opt) {
          setCurrentEntity(LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID)
        }
      }
    },
    [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: {
      title: DROPDOWN_ENTITY.SUB_ACCOUNTS,
      count: subAccountOptions?.length || 0,
      options: subAccountOptions,
      selected: navFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
      back: LOOKER_FILTER_KEYS.ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: opt,
          [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
          [LOOKER_FILTER_KEYS.SITE_ID]: ""
        }))
        setSearchValue("")
        if (!!opt) {
          setCurrentEntity(LOOKER_FILTER_KEYS.CLIENT_ID)
        }
      },
      onBack: () => {
        setSearchValue("")
        setCurrentEntity(ce => filtersMetadata[ce].back)
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
          [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
          [LOOKER_FILTER_KEYS.SITE_ID]: ""
        }))
      }
    },
    [LOOKER_FILTER_KEYS.CLIENT_ID]: {
      title: DROPDOWN_ENTITY.CLIENT,
      count: clientOptions?.length || 0,
      options: clientOptions,
      selected: navFilters[LOOKER_FILTER_KEYS.CLIENT_ID],
      back: LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID,
      onSelect: (opt) => {
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.CLIENT_ID]: opt,
          [LOOKER_FILTER_KEYS.SITE_ID]: ""
        }))
        setSearchValue("")
        if (!!opt) {
          setCurrentEntity(LOOKER_FILTER_KEYS.SITE_ID)
        }
      },
      onBack: () => {
        setSearchValue("")
        setCurrentEntity(ce => filtersMetadata[ce].back)
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
          [LOOKER_FILTER_KEYS.SITE_ID]: ""
        }))
      }
    },
    [LOOKER_FILTER_KEYS.SITE_ID]: {
      title: DROPDOWN_ENTITY.SITES,
      count: siteOptions?.length || 0,
      options: siteOptions,
      selected: navFilters[LOOKER_FILTER_KEYS.SITE_ID],
      back: LOOKER_FILTER_KEYS.CLIENT_ID,
      onSelect: (opt) => {
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.SITE_ID]: opt
        }))
        setSearchValue("")
      },
      onBack: () => {
        setSearchValue("")
        setCurrentEntity(ce => filtersMetadata[ce].back)
        setNavFilters(nf => ({
          ...nf,
          [LOOKER_FILTER_KEYS.SITE_ID]: ""
        }))
      }
    }
  }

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
      (hierarchy?.length === 1 ||
        exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
      hierarchy?.[0]?.clients?.length === 1 &&
      globalFilters?.[LOOKER_FILTER_KEYS.AGENCY_ID] === "" &&
      globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID] === ""
    ) {
      const clientOptions = getClientOptions(
        hierarchy?.[0]?.id,
        agencyOptions
      );
      const params = Object.fromEntries([...searchParams]);
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.AGENCY_ID]: hierarchy?.[0]?.id,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientOptions?.[1]?.id,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]:
          (window.location.pathname === MARKET_INSIGHTS_ROUTE || window.location.pathname === CRM_ROUTE)
            ? params[LOOKER_FILTER_KEYS.DASHBOARD_ID] || ""
            : dashboards?.[DASHBOARD_MAP.client]?.id,
      });
      return;
    }

    if (
      (hierarchy?.length === 1 ||
        exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
      globalFilters?.[LOOKER_FILTER_KEYS.AGENCY_ID] === ""
    ) {
      const params = Object.fromEntries([...searchParams]);
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.AGENCY_ID]: hierarchy?.[0]?.id,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]:
          (window.location.pathname === MARKET_INSIGHTS_ROUTE || window.location.pathname === CRM_ROUTE)
            ? params[LOOKER_FILTER_KEYS.DASHBOARD_ID] || ""
            : dashboards?.[DASHBOARD_MAP.client]?.id,
      });
      return;
    }
  }, [
    agencyOptions,
    dashboards,
    exchangeVisibility,
    hierarchy,
    globalFilters,
    searchParams,
    setSearchParams,
  ]);

  useEffect(() => {
    if (!!globalFilters && !!hierarchy?.length) {
      const {
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
      } = globalFilters;

      setNavFilters(nf => ({
        ...nf,
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
      }))

      const agencyOptions = getAgencyOptions(hierarchy, exchangeVisibility)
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
          .filter(Boolean)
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
          .filter(Boolean)
        const selectedJobGroupsList = jobGroupOptions
          .filter(
            (item) => selectedJobGroupIdList.includes(item.id) && !!item.id
          )
        if (!selectedJobGroupsList?.length) {
          window.location.href = window.location.origin + "/404";
        }
      }
    }
  }, [globalFilters, hierarchy, exchangeVisibility]);

  useEffect(() => {
    if (isWebFilterOpen || isMobileFilterOpen) {
      const {
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
      } = globalFilters;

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
  }, [isWebFilterOpen, isMobileFilterOpen, globalFilters])

  useEffect(() => {
    const search = () => {
      if (!debouncedInputValue || debouncedInputValue.length < 1) {
        setSearchResults([])
        return
      }
      toggleSearching(true)
      const results = searchHierarchyAndViews({ hierarchyData: hierarchy, views, searchValue: debouncedInputValue })
      setSearchResults(results)
      toggleSearching(false)
    }
    search()
  }, [debouncedInputValue, views, hierarchy])


  const selection = searchHierarchyData(hierarchy, Object.fromEntries([...searchParams]))
  const selectionText = Object.values(selection?.name || {})?.filter(Boolean)?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || ""
  const selectionBreadcrumb = selection?.name[LOOKER_FILTER_KEYS.AGENCY_ID] || "All instances"
  const selectionLive = searchHierarchyData(hierarchy, navFilters)
  const selectionBreadcrumbMobile = getBreadCrumbText(selectionLive?.name)


  const entityDropdownOptions = (() => {
    if (!!searchValue) {
      return filtersMetadata[currentEntity]?.options?.filter(item => item?.value?.toLocaleLowerCase().includes(searchValue?.toLocaleLowerCase())) || []
    }
    return filtersMetadata[currentEntity]?.options || []
  })()

  const currentLevel = (() => {
    if (!!navFilters[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) return DROPDOWN_ENTITY.JOB_GROUP
    if (!!navFilters[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) return DROPDOWN_ENTITY.CAMPAIGN
    if (!!navFilters[LOOKER_FILTER_KEYS.CLIENT_ID]) return DROPDOWN_ENTITY.CLIENT
    return DROPDOWN_ENTITY.AGENCY
  })()

  if (!hierarchy) {
    return null;
  }

  return (
    <NavbarFilterContainer>
      <ProductSelection />
      <NavbarTextContainer>
        <SelectionText>{selectionText}</SelectionText>
        <LabelContainer
          onClick={() => {
            if (window.innerWidth <= DEVICE_SIZES_PX.MOBILE) {
              toggleMobileFilter(!isMobileFilterOpen)
            }
            else {
              toggleWebFilter(!isMobileFilterOpen)
            }
            setSearchValue("")
          }}
          isOpen={isWebFilterOpen || isMobileFilterOpen}
        >
          <Icon name="navbar-filter" alt="saved reports" />
          {selectionBreadcrumb}
          <Icon name="arrow-left" alt="arrow" className="SelectView__arrow" />
        </LabelContainer>
      </NavbarTextContainer>
      {
        isWebFilterOpen && (
          <NavbarFilterDropdown
            metadata={Object.values(filtersMetadata || {})}
            onSubmit={() => handleSubmitAndCancel(toggleWebFilter, "submit")}
            onClose={() => toggleWebFilter(false)}
            // hierarchyData={hierarchy}
            searchValue={searchValue}
            onSearchTextChange={(val) => {
              setSearchValue(val)
              if (!!val) {
                toggleSearching(true)
              }
            }}
            searchResults={searchResults}
            currentLevel={currentLevel}
            // views={views}
            loadingStates={{ ...loadingStates, get: isSearching }}
            onFilterChange={(opt, payload) => {
              if (opt === "select") {
                toggleMobileFilter(false)
                toggleWebFilter(false)
              }
              onFilterChange(opt, payload)
            }}
          />
        )
      }
      <NavbarFilterMobile
        isOpen={isMobileFilterOpen}
        currentEntity={currentEntity}
        filtersMetadata={filtersMetadata}
        navFilters={navFilters}
        // hierarchyData={hierarchy}
        entityDropdownOptions={entityDropdownOptions}
        breadCrumbText={selectionBreadcrumbMobile}
        searchValue={searchValue}
        onSearchTextChange={(val) => {
          setSearchValue(val)
          if (!!val) {
            toggleSearching(true)
          }
        }}
        searchResults={searchResults}
        onSubmitAndCancel={(type) => handleSubmitAndCancel(toggleMobileFilter, type)}
        // views={views}
        loadingStates={{ ...loadingStates, get: isSearching }}
        onFilterChange={(opt, payload) => {
          if (opt === "select") {
            toggleMobileFilter(false)
          }
          onFilterChange(opt, payload)
        }}
      />
      {
        isFilterChangeModalOpen && (
          <FilterChangeModal
            onClose={() => toggleFilterChangeModal(false)}
            onSubmit={() => {
              toggleFilterChangeModal(false)
              handleSubmitAndCancel(toggleMobileFilter, "submit", true)
            }}
          />
        )
      }
    </NavbarFilterContainer>
  );
};

export default NavBarFilter;
