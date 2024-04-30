import React, { useEffect, useMemo, useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";

import { ProgrammaticContainer } from "./styles";

import Subheader from "../../components/Subheader";
import SubheaderData from "../../components/SubheaderData";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import AdvancedFilters from "../../components/AdvancedFilters";
import Modal from "../../components/common/Modal";
import Dialog from "../../components/common/Dialog";
import ViewMore from "../../components/ViewMore";
import JobLevelBreakdown from "../../components/JobLevelBreakdown";

import {
  DATE_OPTIONS,
  DEVICE_SIZES_PX,
  HOME_DASHBOARD_VIEW,
  LOOKER_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
  EXCHANGE_VISIBILITY,
} from "../../constants/AppConstants";
import { parseFilterExpressions, toFilterExpression } from "../../utils/helpers";
import { hasFiltersChangedInSavedFilter } from "../../components/MainApp/helpers"
import { formatDate } from "../../utils/dateHelpers"
import Mixpanel from "../../services/MixPanel";
import { getAdvancedFiltersFromFilters } from "./helpers";

export const Programmatic = ({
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
  viewMode,
  views,
  exchangeVisibility
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const [selectedDate, setSelectedDate] = useState(null);
  const [isDialogOpen, toggleDialog] = useState(false);
  const [isDbLoading, toggleDbLoad] = useState(false);
  const [isJobDialogOpen, toggleJobDialog] = useState(false);
  const prevFilters = useRef(null);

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

  useEffect(() => {
    if (!!lookerFilter) {
      const {
        [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
        [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
        [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
        [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
        [LOOKER_FILTER_KEYS.FILTER_ID]: filterId,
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
      let doesFilterHaveAdvancedFilters = false
      if (!!filterId) {
        const advancedFilters = getAdvancedFiltersFromFilters(filterId, views)
        if (!!advancedFilters?.length) {
          doesFilterHaveAdvancedFilters = true
        }
      }
      const prev = prevFilters.current;
      const shouldClear = (doesFilterHaveAdvancedFilters) ? false : (
        agencyId !== prev?.agencyId ||
        clientId !== prev?.clientId ||
        campaignId !== prev?.campaignId ||
        jobGroupId !== prev?.jobgroupId
      )
      if (shouldClear) {
        setAdvancedFilters([]);
      }
      prevFilters.current = lookerFilter;
    }
  }, [lookerFilter, views, setAdvancedFilters]);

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
    if (hierarchyData) {
      if (
        (hierarchyData?.length === 1 ||
          exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
        hierarchyData?.[0]?.clients?.length === 1 &&
        lookerFilter?.[LOOKER_FILTER_KEYS.AGENCY_ID] === "" &&
        lookerFilter?.[LOOKER_FILTER_KEYS.CLIENT_ID] === ""
      ) {
        Mixpanel.trackEvent("Analytics Screen Opened", {
          [MIXPANEL_ATTRIBUTES_KEY.INSTANCE_NAME]: hierarchyData?.[0]?.name,
          [MIXPANEL_ATTRIBUTES_KEY.CLIENT_NAME]: hierarchyData?.[0]?.clients?.[0]?.name,
        });

        return;
      } else if (
        (hierarchyData?.length === 1 ||
          exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) &&
        lookerFilter?.[LOOKER_FILTER_KEYS.AGENCY_ID] === ""
      ) {
        Mixpanel.trackEvent("Analytics Screen Opened", {
          [MIXPANEL_ATTRIBUTES_KEY.INSTANCE_NAME]: hierarchyData?.[0]?.name,
        });

        return;
      } else {
        Mixpanel.trackEvent("Analytics Screen Opened", {});
        return;
      }
    }
  }, [
    hierarchyData,
  ])

  useEffect(() => {
    const params = Object.fromEntries([...searchParams])
    const filterId = params[LOOKER_FILTER_KEYS.FILTER_ID]
    if (!!filterId && !!views?.length) {
      const advancedFilters = getAdvancedFiltersFromFilters(filterId, views)
      if (!!advancedFilters?.length) {
        const parsed = advancedFilters.map(item => toFilterExpression(item, advancedFilterOptions)).filter(Boolean)
        setAdvancedFilters(parsed)
      }
      const hasGlobalFiltersChanged = hasFiltersChangedInSavedFilter(params[LOOKER_FILTER_KEYS.FILTER_ID], views, params)
      if (hasGlobalFiltersChanged) {
        setAdvancedFilters([])
      }
    }
  }, [searchParams, views, advancedFilterOptions])

  if (!embedURL) return null;

  return (
    <ProgrammaticContainer
      className="ProgrammaticContainer"
      isCurrentDashboardUADashboard={isCurrentDashboardUADashboard}
    >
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
          hierarchyData={hierarchyData}
          dashboards={dashboards}
          viewMode={viewMode}
          views={views}
          onDateChange={onDateChange}
          datePickerDisabled={isDbLoading}
          advancedFilters={advancedFilters}
          advancedFilterOptions={advancedFilterOptions}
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
    </ProgrammaticContainer>
  );
}

export default Programmatic;
