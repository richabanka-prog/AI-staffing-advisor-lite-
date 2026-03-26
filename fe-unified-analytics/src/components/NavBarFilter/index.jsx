import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  NavbarFilterContainer,
  SelectionText,
  LabelContainer,
  NavbarTextContainer,
  NavbarFilters,
} from "./styles";

import Icon from "../common/Icon";
import NavbarFilterDropdown from "./NavbarFilterDropdown";
import FilterChangeModal from "./FilterChangeModal";
import MultiLevelDropdown from "../common/MultiLevelDropdown";

import {
  getClientOptions,
  getCampaignOptions,
  getJobGroupOptions,
  getAccounts,
  getSubAccounts,
  getSites,
  getCurrentLevel,
  getCurrentEntity,
  getInitialNavFilters,
  getAccountSubAccountOptions,
  isProductAccessible,
} from "./helpers";
import {
  CAREER_SITE_IDENTIFIERS,
  CRM_IDENTIFIERS,
  DEVICE_SIZES_PX,
  GLOBAL_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
  PROGRAMMATIC_IDENTIFIERS,
  SOCIAL_ANALYTICS_IDENTIFIERS,
} from "../../constants/AppConstants";
import { hasFilterLevelChanged } from "../../pages/helpers";
import useDebounce from "../../utils/useDebounce";
import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { searchHierarchyAndViews } from "./searchHelpers";
import { searchHierarchyData } from "../../utils/searchHelpers";
import { getProductMetadata } from "./metadataHelpers";
import { getBreadcrumbText, getSelectionText } from "./breadcrumbHelpers";
import {
  CAREER_SITE_ROUTE_IDENTIFIER,
  CRM_ROUTE_IDENTIFIER,
  PROGRAMMATIC_REPORT_ROUTE_IDENTIFIER,
  REPORTS_ROUTE_IDENTIFIER,
  SOCIAL_ANALYTICS_ROUTE_IDENTIFIER,
} from "../../constants/AppRoutes";

const NavBarFilter = ({ loadingStates, isNavbarFilterVisible, onFilterChange }) => {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation();

  const { products, dashboards, hierarchy, views } = useGlobalDataStore(
    useShallow((state) => ({
      products: state.products,
      dashboards: state.dashboards,
      hierarchy: state.hierarchy,
      views: state.views,
    }))
  );

  const { globalFilters, currentProduct } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      currentProduct: state.currentProduct,
    }))
  );

  const [isWebFilterOpen, toggleWebFilter] = useState(false);
  const [isAccountsFilterOpen, toggleAccountsFilter] = useState(false);
  const [navFilters, setNavFilters] = useState({
    [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: "",
    [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: "",
    [GLOBAL_FILTER_KEYS.SITE_ID]: "",
    [GLOBAL_FILTER_KEYS.CLIENT_ID]: "",
    [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: "",
    [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: "",
  });
  const [searchValue, setSearchValue] = useState("");
  const debouncedInputValue = useDebounce(searchValue, 500);
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, toggleSearching] = useState(false)
  const [currentEntity, setCurrentEntity] = useState(GLOBAL_FILTER_KEYS.ACCOUNT_ID)
  const [isFilterChangeModalOpen, toggleFilterChangeModal] = useState(false)
  const [currentLevel, setCurrentLevel] = useState("")
  const [accountSearchText, setAccountSearchText] = useState("")

  const accountOptions = useMemo(() => {
    if (!!currentProduct && !!hierarchy) {
      const accounts = (() => {
        if (location.pathname.startsWith(PROGRAMMATIC_REPORT_ROUTE_IDENTIFIER)) {
          return hierarchy?.[PROGRAMMATIC_IDENTIFIERS?.productKey];
        }
        if (
          location.pathname.startsWith(
            `/${REPORTS_ROUTE_IDENTIFIER}/${CAREER_SITE_ROUTE_IDENTIFIER}`
          )
        ) {
          return hierarchy?.[CAREER_SITE_IDENTIFIERS?.productKey];
        }
        if (location.pathname.startsWith(`/${REPORTS_ROUTE_IDENTIFIER}/${CRM_ROUTE_IDENTIFIER}`)) {
          return hierarchy?.[CRM_IDENTIFIERS?.productKey];
        }
        if (
          location.pathname.startsWith(
            `/${REPORTS_ROUTE_IDENTIFIER}/${SOCIAL_ANALYTICS_ROUTE_IDENTIFIER}`
          )
        ) {
          return hierarchy?.[SOCIAL_ANALYTICS_IDENTIFIERS?.productKey];
        }
        return hierarchy?.[currentProduct?.productKey];
      })();
      return getAccounts(accounts);
    }
  }, [hierarchy, currentProduct, location]);

  const subAccountOptions = useMemo(() => {
    return getSubAccounts(navFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID], accountOptions);
  }, [accountOptions, navFilters]);

  const siteOptions = useMemo(() => {
    return getSites(navFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID], subAccountOptions);
  }, [subAccountOptions, navFilters]);

  const clientOptions = useMemo(
    () => getClientOptions(navFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID], subAccountOptions),
    [navFilters, subAccountOptions]
  );

  const campaignOptions = useMemo(
    () => getCampaignOptions(navFilters[GLOBAL_FILTER_KEYS.CLIENT_ID], clientOptions),
    [navFilters, clientOptions]
  );

  const jobGroupOptions = useMemo(
    () => getJobGroupOptions(navFilters[GLOBAL_FILTER_KEYS.CAMPAIGN_ID], campaignOptions),
    [navFilters, campaignOptions]
  );

  const accountSubAccountOptions = useMemo(() => {
    if (!hierarchy || !currentProduct) return []
    const productHierarchy = hierarchy[PROGRAMMATIC_IDENTIFIERS?.productKey]?.length ? hierarchy[PROGRAMMATIC_IDENTIFIERS?.productKey] : hierarchy[currentProduct?.productKey]
    const accounts = productHierarchy || []
    return getAccountSubAccountOptions(accounts, accountSearchText)
  }, [hierarchy, currentProduct, accountSearchText])

  const onSubAccountSelect = (option) => {
    const params = Object.fromEntries([...searchParams]);
    params[GLOBAL_FILTER_KEYS.ACCOUNT_ID] = option.accountId;
    params[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] = option.id;
    params[GLOBAL_FILTER_KEYS.AGENCY_ID] = option.agencyId || "";
    params[GLOBAL_FILTER_KEYS.SITE_ID] = "";
    params[GLOBAL_FILTER_KEYS.CLIENT_ID] = "";
    params[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] = "";
    params[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] = "";
    if (!!params[GLOBAL_FILTER_KEYS.FILTER_ID]) {
      delete params[GLOBAL_FILTER_KEYS.FILTER_ID];
    }
    setSearchParams(params);
    toggleAccountsFilter(false);
    Mixpanel.trackEvent("Account filter selected", {
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: currentProduct?.title,
      [MIXPANEL_ATTRIBUTES_KEY.ACCOUNT_NAME]: option?.display,
    });
    setAccountSearchText("")
  }

  const handleSubmitAndCancel = (toggleFilter, type = "cancel", forceSubmit = false) => {
    toggleFilter(false);
    setSearchValue("");
    if (type === "submit") {
      const params = Object.fromEntries([...searchParams]);
      let updatedSearchParams = {
        ...params,
        ...navFilters,
      };

      const hasLevelChanged = hasFilterLevelChanged(params, navFilters);
      if (hasLevelChanged && !!params[GLOBAL_FILTER_KEYS.FILTER_ID] && !forceSubmit) {
        toggleFilterChangeModal(true);
        return;
      }

      const selections = searchHierarchyData(hierarchy, updatedSearchParams, currentProduct);

      if (!updatedSearchParams?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]) {
        updatedSearchParams[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] =
          selections?.id?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "";
      }

      Mixpanel.trackEvent("Navigation Filter Action", {
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: currentProduct?.title,
        ...(!!selections?.name?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] && {
          [MIXPANEL_ATTRIBUTES_KEY.ACCOUNT_NAME]: selections.name[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        }),
        ...(!!selections?.name?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] && {
          [MIXPANEL_ATTRIBUTES_KEY.SUB_ACCOUNT_NAME]:
            selections.name[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        }),
        ...(!!selections?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] && {
          [MIXPANEL_ATTRIBUTES_KEY.CLIENT_NAME]: !!selections.name[GLOBAL_FILTER_KEYS.CLIENT_ID],
        }),
        ...(!!selections?.name?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] && {
          [MIXPANEL_ATTRIBUTES_KEY.CAMPAIGN_NAME]:
            !!selections.name[GLOBAL_FILTER_KEYS.CAMPAIGN_ID],
        }),
        ...(!!selections?.name?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] && {
          [MIXPANEL_ATTRIBUTES_KEY.JOB_GROUP_NAME]:
            !!selections.name[GLOBAL_FILTER_KEYS.JOB_GROUP_ID],
        }),
      });
      if (!!forceSubmit) {
        delete updatedSearchParams[GLOBAL_FILTER_KEYS.FILTER_ID];
      }
      setSearchParams(updatedSearchParams);
    }
  };

  const selectedAccountOption = accountOptions?.find(
    (accountOption) => accountOption.id === globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
  );

  const selectedSubAccountOption = subAccountOptions?.find(
    (sa) => sa.id === globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]
  );

  const filtersMetadata = getProductMetadata({
    product: currentProduct,
    clientOptions,
    campaignOptions,
    jobGroupOptions,
    accountOptions,
    subAccountOptions,
    siteOptions,
    setNavFilters,
    setSearchValue,
    setCurrentEntity,
    navFilters,
    location,
  });

  useEffect(() => {
    if (!!currentProduct) {
      setCurrentLevel(getCurrentLevel(navFilters, currentProduct));
    }
  }, [currentProduct, navFilters]);

  useEffect(() => {
    if (!!globalFilters) {
      const {
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
        [GLOBAL_FILTER_KEYS.SITE_ID]: siteId = "",
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId = "",
        [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
        [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
      } = globalFilters;
      setNavFilters((nf) => ({
        ...nf,
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: accountId,
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId,
        [GLOBAL_FILTER_KEYS.SITE_ID]: siteId,
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId,
        [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
        [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
      }));
    }
  }, [globalFilters, setNavFilters]);

  useEffect(() => {
    if (isWebFilterOpen) {
      setNavFilters((nf) => getInitialNavFilters(globalFilters, nf, currentProduct));
      setCurrentEntity(getCurrentEntity(globalFilters, currentProduct));
    }
  }, [isWebFilterOpen, globalFilters, currentProduct, setNavFilters]);

  useEffect(() => {
    const search = () => {
      if (!debouncedInputValue || debouncedInputValue.length < 1) {
        setSearchResults([]);
        toggleSearching(false);
        return;
      }
      toggleSearching(true);
      const results = searchHierarchyAndViews({
        hierarchyData: hierarchy,
        views,
        searchValue: debouncedInputValue,
        product: currentProduct,
        dashboards,
        filters: globalFilters,
      });
      setSearchResults(results);
      toggleSearching(false);
    };
    search();
  }, [debouncedInputValue, views, hierarchy, currentProduct, dashboards, globalFilters]);

  const { accountSelection } = getSelectionText(hierarchy, globalFilters, currentProduct, location);
  const { productFilterTitle = "", productFilterSelection = "" } = getBreadcrumbText({
    hierarchy,
    filters: globalFilters,
    product: currentProduct,
    views,
    location,
  });

  const shouldShowViewsDropdown = (() => {
    if (!isProductAccessible({ products, hierarchy, globalFilters, currentProduct })) return false;
    if (Object.values(filtersMetadata || {}).length > 2) return true;
    if (!views?.length || !currentProduct) return false;
    const currentProductViews = views.filter(
      (item) => !!item?.productId && item.productId === currentProduct?.productKey
    );
    return !!currentProductViews?.length;
  })();

  if (!hierarchy) {
    return null;
  }

  return (
    <NavbarFilterContainer isVisible={!!currentProduct}>
      {isNavbarFilterVisible && (
        <NavbarFilters>
          <NavbarTextContainer type="account">
            <SelectionText>{`Account`}</SelectionText>
            <LabelContainer
              style={{ pointerEvents: isAccountsFilterOpen ? "none" : "auto" }}
              onClick={() => {
                toggleAccountsFilter(!isAccountsFilterOpen);
              }}
              isOpen={isAccountsFilterOpen}
            >
              {accountSelection}
              <Icon
                name="arrow-left"
                alt="arrow"
                height="24"
                width="24"
                className="SelectView__arrow"
              />
            </LabelContainer>
          </NavbarTextContainer>
          {shouldShowViewsDropdown && (
            <NavbarTextContainer>
              <SelectionText>{productFilterTitle}</SelectionText>
              <LabelContainer
                style={{ pointerEvents: isWebFilterOpen ? "none" : "auto" }}
                onClick={() => {
                  toggleWebFilter(!isWebFilterOpen);
                  setSearchValue("");
                }}
                isOpen={isWebFilterOpen}
              >
                <Icon name="navbar-filter" alt="saved reports" height="20" width="20" />
                {productFilterSelection}
                <Icon
                  name="arrow-left"
                  alt="arrow"
                  height="24"
                  width="24"
                  className="SelectView__arrow"
                />
              </LabelContainer>
            </NavbarTextContainer>
          )}
          {
            isWebFilterOpen && (
              <NavbarFilterDropdown
                metadata={Object.values(filtersMetadata || {}).slice(2)}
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
                setCurrentLevel={setCurrentLevel}
                loadingStates={{ ...loadingStates, get: isSearching }}
                onFilterChange={(opt, payload) => {
                  if (opt === "select") {
                    toggleWebFilter(false)
                  }
                  onFilterChange(opt, payload)
                }}
              />
            )
          }
          {
            isFilterChangeModalOpen && (
              <FilterChangeModal
                onClose={() => toggleFilterChangeModal(false)}
                onSubmit={() => {
                  toggleFilterChangeModal(false)
                  handleSubmitAndCancel(toggleWebFilter, "submit", true)
                }}
              />
            )
          }
          {
            isAccountsFilterOpen && (
              <MultiLevelDropdown
                placeholder="Search accounts/sub-accounts"
                className="AccountsDropdown"
                selectedSection={selectedAccountOption}
                selected={selectedSubAccountOption}
                sections={accountSubAccountOptions}
                searchBoxAutoFocus={true}
                emptyPlaceholder="No accounts found"
                onSelect={onSubAccountSelect}
                onClose={() => {
                  toggleAccountsFilter(false)
                  setAccountSearchText("")
                }}
                fetchSuggestionsFromParent
                onSearch={setAccountSearchText}
              />
            )
          }
        </NavbarFilters>
      )}
    </NavbarFilterContainer >
  );
};

export default NavBarFilter;
