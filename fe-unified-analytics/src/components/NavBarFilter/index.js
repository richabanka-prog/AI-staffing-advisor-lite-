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
  getAccounts,
  getSubAccounts,
  getSites,
  getCurrentLevel,
  getCurrentEntity,
  getInitialNavFilters,
} from "./helpers";
import {
  DASHBOARD_MAP,
  DEVICE_SIZES_PX,
  EXCHANGE_VISIBILITY,
  LOOKER_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
  PROGRAMMATIC_IDENTIFIERS,
} from "../../constants/AppConstants";
import { hasFilterLevelChanged } from "../MainApp/helpers"
import useDebounce from "../../utils/useDebounce";
import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { searchHierarchyAndViews } from "./searchHelpers";
import { searchHierarchyData } from "../../utils/searchHelpers";
import { getProductMetadata } from "./metadataHelpers";
import { getSelectionTextBreadcrumbMobile, getSelectionTextBreadcrumbWeb } from "./breadcrumbHelpers";

const NavBarFilter = ({
  loadingStates,
  isNavbarFilterVisible,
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
    globalFilters, currentProduct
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
    if (!!currentProduct && !!hierarchy) {
      return getAccounts(hierarchy[currentProduct?.productKey])
    }
  }, [hierarchy, currentProduct])

  const subAccountOptions = useMemo(() => {
    return getSubAccounts(navFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID], accountOptions)
  }, [accountOptions, navFilters])

  const siteOptions = useMemo(() => {
    return getSites(navFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID], subAccountOptions)
  }, [subAccountOptions, navFilters])

  const agencyOptions = useMemo(() => {
    if (!!currentProduct?.productKey && !!hierarchy) {
      return getAgencyOptions(hierarchy[currentProduct?.productKey], exchangeVisibility)
    }
  }, [hierarchy, exchangeVisibility, currentProduct])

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

      const selections = searchHierarchyData(hierarchy, updatedSearchParams, currentProduct)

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

  const selectedAgencyOption = agencyOptions?.find(
    (agencyOption) => agencyOption.id === navFilters[LOOKER_FILTER_KEYS.AGENCY_ID]
  );

  const selectedAccountOption = accountOptions?.find(
    (accountOption) => accountOption.id === navFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]
  );

  const filtersMetadata = getProductMetadata({
    product: currentProduct,
    agencyOptions,
    clientOptions,
    campaignOptions,
    jobGroupOptions,
    accountOptions,
    subAccountOptions,
    siteOptions,
    setNavFilters,
    setSearchValue,
    setCurrentEntity,
    navFilters
  })

  useEffect(() => {
    if (!!hierarchy && currentProduct?.productKey === PROGRAMMATIC_IDENTIFIERS.productKey) {
      const progHierarchy = hierarchy[currentProduct?.productKey]
      if (
        (!!progHierarchy?.length && exchangeVisibility === EXCHANGE_VISIBILITY.OPEN)
      ) {
        const params = {
          ...Object.fromEntries([...searchParams]),
          [LOOKER_FILTER_KEYS.AGENCY_ID]: "",
          [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
          [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
          [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
          [LOOKER_FILTER_KEYS.DASHBOARD_ID]: Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.DASHBOARD_ID] || dashboards?.[DASHBOARD_MAP.client]?.id,
        }

        if (
          progHierarchy?.[0]?.clients?.length === 1 &&
          globalFilters?.[LOOKER_FILTER_KEYS.AGENCY_ID] === "" &&
          globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID] === ""
        ) {
          const clientOptions = getClientOptions(
            progHierarchy?.[0]?.id,
            agencyOptions
          );
          params[LOOKER_FILTER_KEYS.AGENCY_ID] = progHierarchy?.[0]?.id
          params[LOOKER_FILTER_KEYS.CLIENT_ID] = clientOptions?.[1]?.id
          setSearchParams(params)
          return
        }
        if (globalFilters?.[LOOKER_FILTER_KEYS.AGENCY_ID] === "") {
          params[LOOKER_FILTER_KEYS.AGENCY_ID] = progHierarchy?.[0]?.id
          setSearchParams(params)
          return
        }
      }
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
      setNavFilters(nf => getInitialNavFilters(globalFilters, nf, currentProduct))
      setCurrentEntity(getCurrentEntity(globalFilters, currentProduct))
    }
  }, [isWebFilterOpen, isMobileFilterOpen, globalFilters, currentProduct])

  useEffect(() => {
    const search = () => {
      if (!debouncedInputValue || debouncedInputValue.length < 1) {
        setSearchResults([])
        return
      }
      toggleSearching(true)
      const results = searchHierarchyAndViews({
        hierarchyData: hierarchy,
        views,
        searchValue: debouncedInputValue,
        product: currentProduct,
        dashboards
      })
      setSearchResults(results)
      toggleSearching(false)
    }
    search()
  }, [debouncedInputValue, views, hierarchy, currentProduct, dashboards])


  const { selectionText, selectionBreadcrumb } = getSelectionTextBreadcrumbWeb(hierarchy, globalFilters, currentProduct)
  const breadCrumbTextMobile = getSelectionTextBreadcrumbMobile({
    hierarchyData: hierarchy,
    filters: navFilters,
    product: currentProduct,
    selectedAgencyOption,
    selectedAccountOption,
    currentEntity,
    clientOptions,
    campaignOptions,
    jobGroupOptions,
    accountOptions,
    subAccountOptions,
    siteOptions
  })



  const entityDropdownOptions = (() => {
    if (!!searchValue) {
      return filtersMetadata[currentEntity]?.options?.filter(item => item?.value?.toLocaleLowerCase().includes(searchValue?.toLocaleLowerCase())) || []
    }
    return filtersMetadata?.[currentEntity]?.options || []
  })()

  const currentLevel = getCurrentLevel(navFilters, currentProduct)

  if (!hierarchy) {
    return null;
  }

  return (
    <NavbarFilterContainer isVisible={!!currentProduct}>
      {
        !!currentProduct && <ProductSelection />
      }
      {
        isNavbarFilterVisible && (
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
        )
      }
      {
        isWebFilterOpen && (
          <NavbarFilterDropdown
            metadata={Object.values(filtersMetadata || {})}
            onSubmit={() => handleSubmitAndCancel(toggleWebFilter, "submit")}
            onClose={() => toggleWebFilter(false)}
            searchValue={searchValue}
            onSearchTextChange={(val) => {
              setSearchValue(val)
              if (!!val) {
                toggleSearching(true)
              }
            }}
            searchResults={searchResults}
            currentLevel={currentLevel}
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
        breadCrumbText={breadCrumbTextMobile}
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
