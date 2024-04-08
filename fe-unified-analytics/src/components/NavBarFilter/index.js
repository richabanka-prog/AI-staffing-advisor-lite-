import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  NavbarFilterContainer,
  SelectionText,
  LabelContainer,
  NavbarTextContainer,
} from "./styles";

import Icon from "../common/Icon";
import NavbarFilterDropdown from "./NavbarFilterDropdown";
import NavbarFilterMobile from "./Mobile";

import {
  getAgencyOptions,
  getClientOptions,
  getCampaignOptions,
  getJobGroupOptions,
  searchHierarchyAndViews,
  DROPDOWN_ENTITY,
} from "./helper";
import {
  DASHBOARD_MAP,
  EXCHANGE_VISIBILITY,
  LOOKER_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
  MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY,
} from "../../constants/AppConstants";
import { getUserAndOtherAttributes, searchHierarchyData } from "../../utils/helpers";
import useDebounce from "../../utils/useDebounce";
import Mixpanel from "../../services/MixPanel";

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
  const debouncedInputValue = useDebounce(searchValue, 500);
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, toggleSearching] = useState(false)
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

  const handleSubmitAndCancel = (type = "cancel") => {
    toggleFilter(false);
    setSearchValue("");
    if (type === "submit") {
      const updatedSearchParams = {
        ...Object.fromEntries([...searchParams]),
        ...navFilters,
      };
      console.log(
        localStorage.getItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.INSTANCE_NAME
        ),
        localStorage.getItem(MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CLIENT_NAME),
        localStorage.getItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CAMPAIGN_NAME
        ),
        localStorage.getItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.JOB_GROUP_NAME
        )
      );
        console.log({
          ...getUserAndOtherAttributes(),
          ...(localStorage.getItem(
            MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.INSTANCE_NAME
          ) && {
            [MIXPANEL_ATTRIBUTES_KEY.INSTANCE_NAME]: localStorage.getItem(
              MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.INSTANCE_NAME
            ),
          }),
          ...(localStorage.getItem(
            MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CLIENT_NAME
          ) && {
            [MIXPANEL_ATTRIBUTES_KEY.CLIENT_NAME]: localStorage.getItem(
              MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CLIENT_NAME
            ),
          }),
          ...(localStorage.getItem(
            MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CAMPAIGN_NAME
          ) && {
            [MIXPANEL_ATTRIBUTES_KEY.CAMPAIGN_NAME]: localStorage.getItem(
              MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CAMPAIGN_NAME
            ),
          }),
          ...(localStorage.getItem(
            MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.JOB_GROUP_NAME
          ) && {
            [MIXPANEL_ATTRIBUTES_KEY.JOB_GROUP_NAME]: localStorage.getItem(
              MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.JOB_GROUP_NAME
            ),
          }),
        });
      Mixpanel.trackEvent("Navigation Filter Action", {
        ...getUserAndOtherAttributes(),
        ...(localStorage.getItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.INSTANCE_NAME
        ) && {
          [MIXPANEL_ATTRIBUTES_KEY.INSTANCE_NAME]: localStorage.getItem(
            MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.INSTANCE_NAME
          ),
        }),
        ...(localStorage.getItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CLIENT_NAME
        ) && {
          [MIXPANEL_ATTRIBUTES_KEY.CLIENT_NAME]: localStorage.getItem(
            MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CLIENT_NAME
          ),
        }),
        ...(localStorage.getItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CAMPAIGN_NAME
        ) && {
          [MIXPANEL_ATTRIBUTES_KEY.CAMPAIGN_NAME]: localStorage.getItem(
            MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CAMPAIGN_NAME
          ),
        }),
        ...(localStorage.getItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.JOB_GROUP_NAME
        ) && {
          [MIXPANEL_ATTRIBUTES_KEY.JOB_GROUP_NAME]: localStorage.getItem(
            MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.JOB_GROUP_NAME
          ),
        }),
      });
      setSearchParams(updatedSearchParams);
    }
  };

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

  useEffect(() => {
    if (!debouncedInputValue || debouncedInputValue.length <= 1) {
      setSearchResults([])
      return
    }
    toggleSearching(true)
    const results = searchHierarchyAndViews({ hierarchyData, views, searchValue: debouncedInputValue })
    setSearchResults(results)
    toggleSearching(false)
  }, [debouncedInputValue, views, hierarchyData])


  const selection = searchHierarchyData(hierarchyData, Object.fromEntries([...searchParams]))
  const selectionText = Object.values(selection?.name || {})?.filter(Boolean)?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || ""
  const selectionBreadcrumb = selection?.name[LOOKER_FILTER_KEYS.AGENCY_ID] || "All instances"
  const selectionLive = searchHierarchyData(hierarchyData, navFilters)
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

  if (!hierarchyData) {
    return null;
  }

  return (
    <NavbarFilterContainer>
      <NavbarTextContainer>
        <SelectionText>{selectionText}</SelectionText>
        <LabelContainer
          onClick={() => {
            toggleFilter(!isFilterOpen)
            setSearchValue("")
          }}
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
            onClose={() => toggleFilter(false)}
            hierarchyData={hierarchyData}
            searchValue={searchValue}
            onSearchTextChange={setSearchValue}
            searchResults={searchResults}
            currentLevel={currentLevel}
            views={views}
            loadingStates={{ ...loadingStates, get: isSearching }}
            onFilterChange={(opt, payload) => {
              if (opt === "select") {
                toggleFilter(false)
              }
              onFilterChange(opt, payload)
            }}
          />
        )
      }
      <NavbarFilterMobile
        isOpen={isFilterOpen}
        currentEntity={currentEntity}
        filtersMetadata={filtersMetadata}
        navFilters={navFilters}
        hierarchyData={hierarchyData}
        entityDropdownOptions={entityDropdownOptions}
        breadCrumbText={selectionBreadcrumbMobile}
        searchValue={searchValue}
        onSearchTextChange={setSearchValue}
        searchResults={searchResults}
        onSubmitAndCancel={handleSubmitAndCancel}
        views={views}
        loadingStates={{ ...loadingStates, get: isSearching }}
        onFilterChange={(opt, payload) => {
          if (opt === "select") {
            toggleFilter(false)
          }
          onFilterChange(opt, payload)
        }}
      />
    </NavbarFilterContainer>
  );
};

export default NavBarFilter;
