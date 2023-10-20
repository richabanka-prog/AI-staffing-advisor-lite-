import React, { useEffect, useMemo, useState, useRef } from "react";
import {
  Navigate,
  Route,
  Routes,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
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

import {
  DATE_OPTIONS,
  HOME_DASHBOARD_VIEW,
  LOOKER_FILTER_KEYS,
  formatDate,
} from "../../constants/AppConstants";
import { parseFilterExpressions } from "../../utils/helpers";
import { useFetchCIFFields } from "../../api/reports";
import { JOB_DIMENSION_OPTIONS_HOME } from "../../constants/ReportsConstants";

const getAdvancedFilterOptions = (showPublisherFilter) => [
  { id: 1, name: "Campaign name", enabled: true, field: "campaignName" },
  { id: 2, name: "Job group name", enabled: true, field: "jobgroupName" },
  {
    id: 3,
    name: "Publisher name",
    enabled: showPublisherFilter,
    field: "publisherName",
  },
  {
    id: 4,
    name: "Publisher type",
    enabled: showPublisherFilter,
    field: "publisherType",
  },
];

const getJobFields = () => [
  ...JOB_DIMENSION_OPTIONS_HOME.flatMap((item) => item.options).map((item) => ({
    ...item,
    id: JSON.stringify(item),
    name: item.name,
    enabled: true,
    field: item.key,
  })),
];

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
  setLookerFilter,
  setViewMoreDb,
  setJobGroupDetails,
  advancedFilters,
  setAdvancedFilters
}) {
  let [searchParams, setSearchParams] = useSearchParams();

  let navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState(null);
  const [isDialogOpen, toggleDialog] = useState(false);
  const [isDbLoading, toggleDbLoad] = useState(false);
  const [isJobDialogOpen, toggleJobDialog] = useState(false);

  const prevFilters = useRef(null);

  const { data: { data: { fields: cifFields } = {} } = {} } = useFetchCIFFields(
    Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.CLIENT_ID]
  );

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

  const handleFilterSelection = (filters) => {
    console.log("filter selection", { filters });
    setAdvancedFilters(filters);
  };

  const advancedFilterOptions = useMemo(() => {
    const params = Object.fromEntries([...searchParams]);
    const { [LOOKER_FILTER_KEYS.CLIENT_ID]: campaignId = "" } = params || {};
    if (!campaignId) {
      return getAdvancedFilterOptions(showPublisherFilter).map((item) => ({
        ...item,
        key: item.name,
        filter: item.field,
      }));
    }
    const cifs = Object.entries(cifFields || {});

    let jobFilters = [
      ...getAdvancedFilterOptions(showPublisherFilter).map((item) => ({
        ...item,
        key: item.name,
        filter: item.field,
      })),
      ...getJobFields().map((item) => ({
        ...item,
        key: item.name,
        filter: item.field,
      })),
    ];
    if (!!cifs?.length) {
      const cif = cifs.map(([key, value]) => ({
        id: key,
        name: key,
        enabled: true,
        filter: value,
        key: key,
      }));
      jobFilters = [...jobFilters, ...cif];
    }

    return jobFilters;
  }, [showPublisherFilter, cifFields, searchParams]);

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
      setJobGroupDetails(null);
    };
  }, []);

  useEffect(() => {
    if (!!jobGroupDetails) {
      toggleJobDialog(true);
    }
  }, [jobGroupDetails]);

  useEffect(() => {
    window.onmessage = (event) => {
      if (event.data?.type === "viewMoreLink") {
        console.log("View more link", event.data);
        const params = Object.fromEntries([...searchParams]);
        const urlSearchParams = "?" + new URLSearchParams(params).toString();
        navigate({
          pathname: event.data?.route,
          search: urlSearchParams,
        });
      }
    };
    return () => {
      window.onmessage = null;
    };
  }, [navigate, searchParams]);

  if (!embedURL) return null;

  return (
    <AnalyticsContainer>
      <SubheaderData
        lookerFilter={lookerFilter}
        entityCountData={entityCountData}
      />
      <Subheader
        name={username}
        selectedDate={selectedDate}
        onDateChange={onDateChange}
      />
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
      <EmbeddedDashboard
        embedURL={embedURL}
        lookerFilter={lookerFilter}
        localWidgetFilters={localFilters}
        advancedFilters={advancedFilters}
        advancedFilterOptions={advancedFilterOptions}
        onDbLoad={toggleDbLoad}
        setLookerFilter={setLookerFilter}
      />
      {isDialogOpen && (
        <Modal onClose={() => toggleDialog(false)}>
          <Dialog title={viewMoreDb?.title} onClose={() => toggleDialog(false)}>
            <ViewMore
              dbDetails={viewMoreDb}
              dashboards={dashboards}
              lookerFilter={lookerFilter}
              advancedFilters={advancedFilters}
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
    </AnalyticsContainer>
  );
}

export default Analytics;
