import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { startOfMonth, subMonths, isSameDay, isAfter } from "date-fns";

import {
  CRMContainer,
  EmptyContainer,
  Header,
  Body,
  Row,
  SkeletonContainer,
  LoadingContainer,
} from "./styles";

import Subheader from "../../components/common/Subheader";
import Loader from "../../components/common/Loader";
import WidgetLoader from "../../components/common/WidgetLoader";
import ReportDownloadForm from "../Reports/ReportDownloadForm";
import Modal from "../../components/common/Modal";
import Upgrade from "../../components/common/Locked";
import { alert } from "../../components/common/Toast";

import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { useFetchCampaigns, useFetchCRMWidgetsData, useFetchLocations } from "../../api/crm";
import {
  buildCampaignListPayload,
  buildCountryListPayload,
} from "./apiHelpers";
import { CRM_IDENTIFIERS, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import {
  buildPayload,
  getLocalFilters,
  parsePayloadFilters,
  parseDownloadedFile,
  getOrderedWidgets,
} from "./helpers";
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import { DOWNLOAD_FORMAT_OPTIONS } from "../../components/common/DetailedInsightsAPI/helpers";
import { downloadWidget } from "../../apiHandlers/common";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";

const CRM = () => {
  const {
    hierarchy,
    models,
    products,
    metadata,
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      models: state.models,
      products: state.products,
      metadata: state.metadata,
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
  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [isDownloading, toggleDownloading] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);

  const { data: { data: campaigns } = [], isLoading: isCampaignsLoading } =
    useFetchCampaigns(
      buildCampaignListPayload(globalFilters, models),
      parsePayloadFilters(globalFilters)
    );

  const { data: { data: locations } = [], isLoading: isLocationsLoading } =
    useFetchLocations(
      buildCountryListPayload(globalFilters, models),
      parsePayloadFilters(globalFilters)
    );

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
    const combined = {
      ...filters,
      date: dateGlobal,
      useOldNewTable,
      ...(!!campaigns?.length && {
        campaigns: JSON.stringify(campaigns),
      }),
      ...(!!locations?.length && {
        locations: JSON.stringify(locations),
      }),
      ...localFilters,
    }
    return combined
  }, [localFilters, globalFilters, campaigns, locations])

  const isLoading = !products?.length || !hierarchy || !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID];

  const widgets = useMemo(() => {
    const widgetList = metadata?.apiDashboards?.crm?.main || []
    const widgetMap = getOrderedWidgets(widgetList)
    return widgetMap
  }, [metadata?.apiDashboards])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return widgetsConfig
  }, [widgets])

  const apiResponse = useFetchCRMWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgets?.flatMap(row => row),
    enabled: !isLoading,
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {}
    const allWidgets = widgets?.flatMap(row => row)
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading || apiResponse[index]?.isIdle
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

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {})
      setLocalFilters(lf => ({ ...lf, ...final }))
    } else {
      setLocalFilters(lf => ({
        ...lf,
        [filters.field]: filters.value
      }))
    }
  }

  const handleDownloadSubmit = async (opt) => {
    if (!!widgetToDownload) {
      toggleDownloading(true)
      try {
        const widget = widgets?.flatMap(row => row).find(widget => widget.widgetId === widgetToDownload)
        const payload = widget.buildPayload({ filters: combinedFilters })
        const params = { format: opt }
        const response = await downloadWidget({ payload, apiIdentifier: widget.widgetId, params, productId: CRM_IDENTIFIERS.apiIdentifierKey })
        parseDownloadedFile({ response, format: opt, name: widget.downloadedFileName })
        toggleDownloading(false)
        toggleDownloadPopup(false)
      } catch (error) {
        console.log("Error during widget download", error)
        alert("Error in downloading report. Please try again later.", "error")
        toggleDownloading(false)
      }
    }
  }

  useEffect(() => {
    if (!!metadata?.apiDashboards?.crm?.main?.length) {
      setLocalFilters(getLocalFilters({ locations, campaigns }))
    }
  }, [metadata?.apiDashboards, JSON.stringify(locations), JSON.stringify(campaigns)])

  useEffect(() => {
    Mixpanel.trackEvent("CRM Analytics Opened", {});
  }, []);

  const Load = (flex = "1", key) => (
    <LoadingContainer style={{ flex }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  )

  const isLocked = !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find(item => item.productKey === CRM_IDENTIFIERS.productKey) ||
    !hierarchy?.[CRM_IDENTIFIERS.productKey]?.find(item => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]);

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
    const entity = results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || ""
    return (
      <Upgrade
        entity={entity}
        {...CRM_IDENTIFIERS.unlockDetails}
      />
    )
  }

  return (
    <CRMContainer>
      <Header>
        <Subheader
          title="CRM"
          entity={getSelectedEntityName(hierarchy, globalFilters, CRM_IDENTIFIERS).name}
          entityType={getSelectedEntityName(hierarchy, globalFilters, CRM_IDENTIFIERS).type}
          filters={combinedFilters}
          filtersDisabled={isLoading}
        />
      </Header>
      <Body>
        {
          (!isLoading && !!widgets?.length) && widgets.map(row => (
            <Row key={row[0]?.widgetId}>
              {
                row.map(widget => (
                  loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                    <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                      <widget.Component
                        data={widgetDataMap[widget.widgetId]}
                        config={configs[widget.widgetId]}
                        filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters: combinedFilters, config: configs[widget.widgetId] }) : null}
                        onFilterChange={handleFilterChange}
                        onDownload={() => {
                          toggleDownloadPopup(true)
                          setWidgetToDownload(widget.widgetId)
                        }}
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
        {
          isDownloadPopupOpen && (
            <Modal position="center" className="WidgetDownloadModal" onClose={toggleDownloadPopup}>
              <ReportDownloadForm
                options={DOWNLOAD_FORMAT_OPTIONS}
                showLoadingIcon
                isLoading={isDownloading}
                onSubmit={handleDownloadSubmit}
                onClose={() => {
                  toggleDownloadPopup(false)
                }} />
            </Modal>
          )
        }
      </Body>
    </CRMContainer>
  );
};

export default CRM;
