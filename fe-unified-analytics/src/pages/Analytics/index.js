import React, { useEffect, useMemo, useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";

import { AnalyticsContainer } from "./styles";

import Subheader from "../../components/Subheader";
import SubheaderData from "../../components/SubheaderData";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import AdvancedFilters from "../../components/AdvancedFilters";
import Modal from "../../components/common/Modal";
import Dialog from "../../components/common/Dialog";
import ViewMore from "../../components/ViewMore";
import JobLevelBreakdown from "../../components/JobLevelBreakdown";
import SaveFilters from "../../components/SaveFilter";

import {
  DATE_OPTIONS,
  DEVICE_SIZES_PX,
  HOME_DASHBOARD_VIEW,
  LOOKER_FILTER_KEYS,
  formatDate,
} from "../../constants/AppConstants";
import { parseFilterExpressions } from "../../utils/helpers";
import Mixpanel from "../../services/MixPanel";
import { useCreateFilter } from "../../api/filters";

const SAVE_FILTER_TITLE = "Save as new"
const UPDATE_FILTER_TITLE = "Save view"

function Analytics({
  embedURL,
  lookerFilter,
  localWidgetFilters,
  username,
  entityCountData,
  hierarchyData,
  showPublisherFilter,
  viewMoreDb,
  dashboards,
  jobGroupDetails,
  setViewMoreDb,
  setJobGroupDetails,
  advancedFilters,
  advancedFilterOptions,
  setAdvancedFilters,
  isCurrentDashboardUADashboard,
}) {
  let [searchParams, setSearchParams] = useSearchParams();
  const [selectedDate, setSelectedDate] = useState(null);
  const [isDialogOpen, toggleDialog] = useState(false);
  const [isDbLoading, toggleDbLoad] = useState(false);
  const [isJobDialogOpen, toggleJobDialog] = useState(false);
  const [isSaveFiltersModalOpen, toggleSaveFiltersModal] = useState(false)
  const [saveFiltersTitle, setSaveFiltersTitle] = useState("")
  const prevFilters = useRef(null);
  const AnalyticsContainerRef = useRef(null)

  const { mutateAsync: createFilter, isLoading: isCreateLoading } = useCreateFilter();

  const handleSaveFilter = async (payload) => {
    try {
      const { data } = await createFilter({
        payload, params: {
          [LOOKER_FILTER_KEYS.DASHBOARD_ID]: Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.DASHBOARD_ID]
        }
      });
      console.log({ data })
    } catch (error) {
      const { message } = error;
      console.error("Error when creating filter", message)
    }
  }

  const localFilters = useMemo(() => {
    if (!advancedFilters.length) return localWidgetFilters;
    const combined = advancedFilters
      .map((item) => ({
        ...item,
        ...advancedFilterOptions.find((i) => i.name === item.key),
      }))
      .reduce(
        (acc, item) => ({
          ...acc,
          ...parseFilterExpressions(item, advancedFilterOptions),
        }),
        {}
      );
    console.log("localfilters", {
      ...localWidgetFilters,
      ...combined,
    });
    return {
      ...localWidgetFilters,
      ...combined,
    };
  }, [localWidgetFilters, advancedFilters, advancedFilterOptions]);

  const handleFilterSelection = (filters) => {
    console.log("filter selection", { filters });
    setAdvancedFilters(filters);
  };

  const onDateChange = (date, option) => {
    console.log("in date change", date);
    let toEndDate = date;
    if (option.key === "this week" || option.key === "this month") {
      const start =
        option.key === "this week"
          ? startOfWeek(new Date(), { weekStartsOn: 1 })
          : startOfMonth(new Date());
      const end =
        option.key === "this week"
          ? endOfWeek(new Date(), { weekStartsOn: 1 })
          : endOfMonth(new Date());
      toEndDate = `${formatDate(start, "start")} to ${formatDate(end, "end")}`;
    }
    if (option.key === "custom") {
      const dateOption = DATE_OPTIONS.find((item) => item.key === "this month");
      if (date === dateOption.getDateFilterString()) {
        toEndDate = dateOption.getDateFilterStringTillEnd();
      }
    }
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      Date: date,
      dateProjectedSpend: toEndDate,
    });
  };

  const handleSaveAsNew = () => {
    setSaveFiltersTitle(SAVE_FILTER_TITLE)
    toggleSaveFiltersModal(true)
  }

  const handleSaveChanges = () => {
    setSaveFiltersTitle(UPDATE_FILTER_TITLE)
    toggleSaveFiltersModal(true)
  }

  useEffect(() => {
    if (!!lookerFilter) {
      const {
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
        Date: date,
      } = lookerFilter;
      if (date) {
        const [d1, d2] = date.split(" to ");
        const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
        const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
        setSelectedDate([start, end]);
      } else {
        setSelectedDate(null);
      }
      const prev = prevFilters.current;
      const shouldClear =
        agencyId !== prev?.agencyId ||
        clientId !== prev?.clientId ||
        campaignId !== prev?.campaignId ||
        jobGroupId !== prev?.jobgroupId;
      if (shouldClear) {
        setAdvancedFilters([]);
      }
      prevFilters.current = lookerFilter;
    }
  }, [lookerFilter]);

  useEffect(() => {
    if (viewMoreDb) {
      toggleDialog(true);
    }
  }, [viewMoreDb]);

  useEffect(() => {
    return () => {
      setViewMoreDb(null);
      toggleDialog(false);
      toggleJobDialog(false);
      if (window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
        setJobGroupDetails(null);
      }
    };
  }, []);

  useEffect(() => {
    if (!!jobGroupDetails && window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
      toggleJobDialog(true);
    } else if (window.innerWidth > DEVICE_SIZES_PX.MOBILE) {
      toggleJobDialog(false);
    }
  }, [jobGroupDetails]);

  useEffect(() => {
    Mixpanel.trackEvent("Analytics Screen Opened");
  }, []);

  if (!embedURL) return null;

  return (
    <AnalyticsContainer className="AnalyticsContainer" isCurrentDashboardUADashboard={isCurrentDashboardUADashboard}>
      {isCurrentDashboardUADashboard && (
        <SubheaderData
          lookerFilter={lookerFilter}
          entityCountData={entityCountData}
        />
      )}
      {isCurrentDashboardUADashboard && (
        <Subheader
          name={username}
          selectedDate={selectedDate}
          onDateChange={onDateChange}
          datePickerDisabled={isDbLoading}
          onSaveAsNew={handleSaveAsNew}
          onSaveChanges={handleSaveChanges}
        />
      )}
      {isCurrentDashboardUADashboard && (
        <AdvancedFilters
          filters={advancedFilterOptions}
          view={HOME_DASHBOARD_VIEW}
          onChange={handleFilterSelection}
          value={advancedFilters}
          hierarchyData={hierarchyData}
          showPublisherFilter={showPublisherFilter}
          className="AdvancedFilters_Main"
          disabled={isDbLoading}
        />
      )}
      <EmbeddedDashboard
        embedURL={embedURL}
        lookerFilter={lookerFilter}
        localWidgetFilters={localFilters}
        onDbLoad={toggleDbLoad}
        dashboards={dashboards}
      />
      {isDialogOpen && (
        <Modal onClose={() => toggleDialog(false)}>
          <Dialog title={viewMoreDb?.title} onClose={() => toggleDialog(false)}>
            <ViewMore
              dbDetails={viewMoreDb}
              dashboards={dashboards}
              lookerFilter={lookerFilter}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
            />
          </Dialog>
        </Modal>
      )}
      {isJobDialogOpen && (
        <Modal onClose={() => toggleJobDialog(false)}>
          <Dialog
            subtitle={`Job group : ${jobGroupDetails?.jobGroupName || ""}`}
            title="Job level breakdown"
            onClose={() => toggleJobDialog(false)}
          >
            <JobLevelBreakdown
              jobGroupDetails={jobGroupDetails}
              advancedFiltersFromParent={advancedFilters}
              showPublisherFilter={showPublisherFilter}
            />
          </Dialog>
        </Modal>
      )}
      {
        isSaveFiltersModalOpen && (
          <Modal position="center" className="SaveFilterModal" onClose={() => toggleSaveFiltersModal(false)}>
            <SaveFilters
              title={saveFiltersTitle}
              onSubmit={handleSaveFilter}
              onClose={() => toggleSaveFiltersModal(false)}
            />
          </Modal>
        )
      }
    </AnalyticsContainer>
  );
}

export default Analytics;
