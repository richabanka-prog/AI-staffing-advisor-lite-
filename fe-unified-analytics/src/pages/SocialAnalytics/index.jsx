import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import {
  isAfter,
  isSameDay,
  startOfMonth,
  subMonths
} from "date-fns";

import {
  SocialAnalyticsContainer,
  ContentContainer,
  HeaderContainer,
  Row,
  SkeletonContainer,
  LoadingContainer,
  EmptyContainer
} from "./styles";

import Subheader from "../../components/common/Subheader";
import Upgrade from "../Upgrade";
import WidgetLoader from "../../components/common/WidgetLoader";
import Loader from "../../components/common/Loader";

import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { SOCIAL_ANALYTICS_IDENTIFIERS, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { buildPayload, getOrderedWidgets, WIDGET_LOCAL_FILTERS } from "./helpers";
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import { useFetchCampaigns, useFetchSocialAnalyticsWidgetsData } from "../../api/socialAnalytics";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";

const SocialAnalytics = () => {
  const {
    hierarchy,
    products,
    apiDashboards,
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      apiDashboards: state.apiDashboards,
    }))
  );

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null)
  const [loadAll, toggleLoadAll] = useState(false);


  const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD"
    const date = globalFilters[LOOKER_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters

    return {
      ...filters,
      date: dateGlobal,
      useOldNewTable,
      ...localFilters
    };
  }, [globalFilters, localFilters]);

  const {
    data: { data: campaigns } = [],
    isLoading: isCampaignsLoading
  } =
    useFetchCampaigns(globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID]);

  const isLoading = !products?.length || !hierarchy || isCampaignsLoading;

  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.socialAnalytics?.main || []
    const widgetMap = getOrderedWidgets(widgetList)
    return widgetMap
  }, [apiDashboards])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return widgetsConfig
  }, [widgets])

  const apiResponse = useFetchSocialAnalyticsWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgets?.flatMap(row => row),
    enabled: !isLoading,
    loadAll
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {}
    const allWidgets = widgets?.flatMap(row => row)
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading
        return { ...acc, [widgetId]: !!isLoading }
      }, {})
    return widgetLoaders
  }, [apiResponse, widgets])

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return []
    const allWidgets = widgets?.flatMap(row => row)
    const widgetData = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widgetId]: [] }
        return { ...acc, [widgetId]: data?.data?.data || [] }
      }, {})
    return widgetData
  }, [apiResponse, widgets])

  useEffect(() => {
    Mixpanel.trackEvent("Social Analytics Opened", {});
  }, []);

  useEffect(() => {
    if (!!apiDashboards?.socialAnalytics?.main?.length) {
      setLocalFilters(lf => !lf ? WIDGET_LOCAL_FILTERS : lf)
    }
  }, [apiDashboards])

  const isLocked = !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find(item => item.productKey === SOCIAL_ANALYTICS_IDENTIFIERS.productKey) ||
    !hierarchy?.[SOCIAL_ANALYTICS_IDENTIFIERS.productKey]?.find(item => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]);

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
    const entity = results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || ""
    return (
      <Upgrade
        entity={entity}
        {...SOCIAL_ANALYTICS_IDENTIFIERS.unlockDetails}
      />
    )
  }

  if (!apiDashboards?.socialAnalytics?.main?.length) return null

  const Load = (flex = "1") => (
    <LoadingContainer style={{ flex }}>
      <WidgetLoader />
    </LoadingContainer>
  )

  return (
    <SocialAnalyticsContainer>
      <HeaderContainer>
        <Subheader
          title="Social Analytics"
          entity={
            getSelectedEntityName(
              hierarchy,
              globalFilters,
              SOCIAL_ANALYTICS_IDENTIFIERS
            ).name
          }
          entityType={
            getSelectedEntityName(
              hierarchy,
              globalFilters,
              SOCIAL_ANALYTICS_IDENTIFIERS
            ).type
          }
          filtersDisabled={Object.values(loaders).some(Boolean)}
          showSaveSchedule={false}
        />
      </HeaderContainer>
      <ContentContainer onScroll={(e) => {
        const scrolled = e.target.scrollTop
        toggleLoadAll(scrolled > 300)
      }}
      >
        {
          (!isLoading && !!widgets?.length) && widgets.map(row => (
            <Row key={row[0]?.widgetId}>
              {
                row.map(widget => (
                  loaders[widget.widgetId] ? Load(widget.widgetPosition.width) : (
                    <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                      <widget.Component
                        data={widgetDataMap[widget.widgetId]}
                        config={configs[widget.widgetId]}
                        filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters: combinedFilters, config: configs[widget.widgetId] }) : null}
                      // onFilterChange={handleFilterChange}
                      // onGlobalFilterChange={handleGlobalFilterChange}
                      // onDetailedInisights={() => handleDetailedInisights(widget.widgetId)}
                      // onDownload={() => handleOnDownload(widget.widgetId)}
                      />
                    </SkeletonContainer>
                  )
                ))
              }
            </Row>
          ))
        }
        {
          isLoading && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </SocialAnalyticsContainer >
  );
};

export default SocialAnalytics;
