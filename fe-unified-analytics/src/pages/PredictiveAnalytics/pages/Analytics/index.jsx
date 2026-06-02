import { endOfMonth, endOfWeek, parse, startOfMonth, startOfWeek } from "date-fns";
import { useEffect, useMemo, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { User, UserRoundCog } from "lucide-react";
import { Typography } from "@mui/material";

import Tab from "../../../../components/common/Tab";
import Datepicker from "../../../../components/common/Datepicker";
import AdvancedFilters from "../../components/AdvancedFilters";
import AddFiltersButton from "./components/AddFiltersButton";
import { getFilterSections } from "./components/AddFiltersButton/configs";
import { AnalyticsWrapper, FiltersContainer, SubTabsContainer, SubTabLabel } from "./styles";

import RecruitersView from "./views/RecruitersView";
import OrdersView from "./views/OrdersView";
import WorkforcePlanningView from "./views/WorkforcePlanningView";

import { LOCAL_FILTER_PARAMS } from "../Overview/redirectHelpers";

import {
  buildDateRangePayload,
  buildSuggestionsPayload,
  getAdvancedFilterOptions,
  getAdvancedFilterSections,
  getLocalFilters,
} from "./helpers";

import {
  useFetchPredictiveAnalyticsDateRange,
  useFetchPredictiveAnalyticsSuggestions,
} from "../../../../api/predictiveAnalytics";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
import { formatDate, parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";
import Mixpanel from "../../../../services/MixPanel";

const SUB_TABS = [
  {
    title: "Recruiters",
    value: "recruiters",
    Icon: User,
  },
  {
    title: "Orders",
    value: "orders",
    iconSrc: "/work_outline_24px.svg",
  },
  {
    title: "Workforce Planning",
    value: "workforce-planning",
    Icon: UserRoundCog,
  },
];

const Analytics = ({
  advancedFilters,
  onAdvancedFiltersChange,
  onOrderClick,
  selectedPersonaType,
  selectedPersona,
  managers = [],
  recruiters = [],
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const { weekStart } = useGlobalDataStore(
    useShallow((state) => ({
      weekStart: state.weekStart,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [dateRange, setDateRange] = useState(null);

  const { data: { data: suggestions = {} } = {} } = useFetchPredictiveAnalyticsSuggestions(
    buildSuggestionsPayload({ filters: globalFilters, advancedFilters })
  );

  const { data: { data: allSuggestions = {} } = {} } = useFetchPredictiveAnalyticsSuggestions(
    buildSuggestionsPayload({ filters: globalFilters })
  );

  const { data: { data: { data: clientDateRange = [] } = {} } = {} } =
    useFetchPredictiveAnalyticsDateRange(buildDateRangePayload({ filters: globalFilters }));

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions({ suggestions, allSuggestions, advancedFilters });
  }, [JSON.stringify(suggestions), JSON.stringify(allSuggestions), advancedFilters]);

  const advancedFilterSections = useMemo(() => {
    return getAdvancedFilterSections({ advancedFilters });
  }, [advancedFilters]);

  // Cleared filters (value null/undefined/"") must be REMOVED from localFilters,
  // not stored as `field: null`. A lingering null key gets spread into every
  // widget payload (e.g. the Total Hiring / Sourcing KPI request bodies), so the
  // chip's close button looked like a no-op for those calls. Deleting the key
  // keeps the filter out of `combinedFilters` entirely.
  const applyFilterEntry = (lf, field, value) => {
    const base = lf || {};
    if (value === null || value === undefined || value === "") {
      if (!(field in base)) return base;
      const next = { ...base };
      delete next[field];
      return next;
    }
    return { ...base, [field]: value };
  };

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      setLocalFilters((lf) =>
        filters.reduce((acc, { field, value }) => applyFilterEntry(acc, field, value), lf || {})
      );
    } else {
      setLocalFilters((lf) => applyFilterEntry(lf, filters.field, filters.value));
    }
  };

  const onDateChange = (date, option) => {
    let toEndDate = date;
    if (option.key === "this month") {
      const start = startOfMonth(new Date());
      const end = endOfMonth(new Date());
      toEndDate = `${formatDate(start, "start")} to ${formatDate(end, "end")}`;
    }
    if (option.key === "week") {
      const THIS_WEEK = `${formatDate(
        startOfWeek(new Date(), { weekStartsOn: weekStart }),
        "start"
      )} to ${formatDate(new Date(), "end")}`;

      if (date === THIS_WEEK) {
        toEndDate = `${formatDate(
          startOfWeek(new Date(), { weekStartsOn: weekStart }),
          "start"
        )} to ${formatDate(endOfWeek(new Date(), { weekStartsOn: weekStart }), "end")}`;
      }
    }
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [GLOBAL_FILTER_KEYS.DATE]: date,
      [GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND]: toEndDate,
    });
    Mixpanel.trackEvent("PA Date Filter Applied", {
      "Screen name": "PA Analytics",
      "Selected Timeframe": date,
    });
  };

  useEffect(() => {
    setLocalFilters((lf) => (!lf ? getLocalFilters() : lf));
  }, []);

  // Seed localFilters + advancedFilters from URL params written by Overview-tab
  // CTAs (LOCAL_FILTER_PARAMS.*). Runs once per param-present; the params are
  // consumed (cleared from URL) so a refresh doesn't re-apply.
  const seedAppliedRef = useRef(false);
  useEffect(() => {
    if (seedAppliedRef.current) return;
    if (!Object.keys(suggestions || {}).length && !advancedFilters?.length) {
      // Wait for suggestions to load so we can translate field labels into
      // advancedFilters option objects with the right `label` shape.
    }

    const incomingLocal = {};
    if (searchParams.get(LOCAL_FILTER_PARAMS.riskGroupLabel)) {
      incomingLocal.riskGroupLabel = searchParams.get(LOCAL_FILTER_PARAMS.riskGroupLabel);
    }
    if (searchParams.get(LOCAL_FILTER_PARAMS.recruiterIdFilter)) {
      incomingLocal.recruiterIdFilter = searchParams.get(LOCAL_FILTER_PARAMS.recruiterIdFilter);
    }
    if (searchParams.get(LOCAL_FILTER_PARAMS.managerIdFilter)) {
      incomingLocal.managerIdFilter = searchParams.get(LOCAL_FILTER_PARAMS.managerIdFilter);
    }
    if (searchParams.get(LOCAL_FILTER_PARAMS.client)) {
      incomingLocal.client = searchParams.get(LOCAL_FILTER_PARAMS.client);
    }
    if (searchParams.get(LOCAL_FILTER_PARAMS.costCenter)) {
      incomingLocal.costCenter = searchParams.get(LOCAL_FILTER_PARAMS.costCenter);
    }
    if (searchParams.get(LOCAL_FILTER_PARAMS.region)) {
      incomingLocal.region = searchParams.get(LOCAL_FILTER_PARAMS.region);
    }
    if (searchParams.get(LOCAL_FILTER_PARAMS.breakdownValue)) {
      // The Orders "Breakdown by" widget selects its metric from the `breakdownByMetric`
      // local filter (matched against metricOptions[].key, e.g. "fill^_probability").
      // Seed it from the redirect's breakdownValue so the widget opens on that metric.
      incomingLocal.breakdownByMetric = searchParams.get(LOCAL_FILTER_PARAMS.breakdownValue);
    }
    // Order category from a CTA redirect now seeds the sub-tab's LOCAL filter
    // (the global filter bar is limited to Client / Cost center / Region). It
    // renders as a removable "+ Add filters" chip via the `jobCategory` field.
    const incomingJobCategory = searchParams.get("localJobCategory");
    if (incomingJobCategory) {
      incomingLocal.jobCategory = incomingJobCategory;
    }

    const hasAny = Object.keys(incomingLocal).length > 0;
    if (!hasAny) {
      seedAppliedRef.current = true;
      return;
    }

    setLocalFilters((lf) => ({ ...(lf || {}), ...incomingLocal }));

    // Strip the consumed params so a refresh doesn't re-seed.
    const cleaned = new URLSearchParams(searchParams);
    Object.values(LOCAL_FILTER_PARAMS).forEach((k) => cleaned.delete(k));
    cleaned.delete("localJobCategory");
    setSearchParams(cleaned, { replace: true });

    seedAppliedRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!!globalFilters) {
      const { [GLOBAL_FILTER_KEYS.DATE]: date } = globalFilters;
      if (date) {
        const [d1, d2] = date.split(" to ");
        const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
        const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
        setSelectedDate([start, end]);
      } else {
        setSelectedDate(null);
      }
    }
  }, [globalFilters]);

  useEffect(() => {
    if (!!clientDateRange?.length) {
      setDateRange([clientDateRange[0]?.["Min Date"], clientDateRange[0]?.["Max Date"]]);
    }
  }, [JSON.stringify(clientDateRange)]);

  useEffect(() => {
    const doesSourceExist = advancedFilters?.find((filter) => filter.field === "sourceType");
    if (!!doesSourceExist) {
      setLocalFilters((lf) => ({ ...lf, sourceAndFunnelSourceType: doesSourceExist.value }));
    }
  }, [advancedFilters]);

  useEffect(() => {
    Mixpanel.trackEvent("PA Analytics Page Opened");
  }, []);

  const activeSubTab =
    SUB_TABS.find((t) => location.pathname.endsWith(`/${t.value}`))?.value || SUB_TABS[0].value;

  const tabOptions = SUB_TABS.map((tab) => {
    let title = tab.title;
    if (tab.value === "recruiters" && selectedPersonaType === "recruiter") {
      title = "Benchmark";
    } else if (
      tab.value === "workforce-planning" &&
      (selectedPersonaType === "ta_lead" || selectedPersonaType === "recruiter")
    ) {
      title = "Scenario Planning";
    }
    const isSelected = tab.value === activeSubTab;
    return {
      ...tab,
      title,
      renderTitleText: () => (
        <SubTabLabel>
          {tab.Icon ? (
            <tab.Icon size={16} strokeWidth={2} />
          ) : (
            <img src={tab.iconSrc} width={16} height={16} alt={title} />
          )}
          <Typography
            variant={isSelected ? "subtitle2SemiBold" : "subtitle2Regular"}
            component="span"
          >
            {title}
          </Typography>
        </SubTabLabel>
      ),
    };
  });

  const ordersViewProps = {
    advancedFilters,
    advancedFilterOptions,
    onOrderClick,
    localFilters,
    selectedDate,
    clientDateRange,
    handleFilterChange,
    selectedPersonaType,
    selectedPersona,
    suggestions: allSuggestions,
    managers,
    recruiters,
  };

  const recruitersViewProps = {
    advancedFilters,
    advancedFilterOptions,
    onOrderClick,
    localFilters,
    selectedDate,
    clientDateRange,
    handleFilterChange,
    selectedPersonaType,
    selectedPersona,
    suggestions: allSuggestions,
    managers,
    recruiters,
  };

  const workforcePlanningViewProps = {
    advancedFilters,
    localFilters,
    handleFilterChange,
    selectedPersonaType,
    selectedPersona,
    suggestions: allSuggestions,
    managers,
    recruiters,
  };

  return (
    <AnalyticsWrapper>
      <FiltersContainer>
        <AdvancedFilters
          filters={advancedFilterOptions}
          sections={advancedFilterSections}
          disabled={false}
          value={advancedFilters}
          onChange={onAdvancedFiltersChange}
          sectionView={true}
        />
        <Datepicker
          selected={selectedDate}
          className="Predictive__Datepicker"
          showLatestOption={true}
          minDate={parseDateToCurrentTimezone(dateRange?.[0])}
          maxDate={parseDateToCurrentTimezone(dateRange?.[1])}
          onChange={onDateChange}
        />
      </FiltersContainer>
      <SubTabsContainer>
        <Tab
          options={tabOptions}
          displayKey="title"
          valueKey="value"
          selected={activeSubTab}
          onTabChange={(item) => {
            const params = location.search;
            navigate({ pathname: item.value, search: params });
          }}
          tabOptionStyle={(props) => `
            padding: 12px;
            border-bottom: ${props.active ? "2px solid #283593" : "2px solid transparent"};
            &:hover {
              border-bottom: ${props.active ? "2px solid #283593" : "2px solid transparent"};
            }
          `}
        />
      </SubTabsContainer>
      <Routes>
        <Route index element={<RecruitersView {...recruitersViewProps} />} />
        <Route path="recruiters" element={<RecruitersView {...recruitersViewProps} />} />
        <Route path="orders" element={<OrdersView {...ordersViewProps} />} />
        <Route
          path="workforce-planning"
          element={<WorkforcePlanningView {...workforcePlanningViewProps} />}
        />
      </Routes>
    </AnalyticsWrapper>
  );
};

export default Analytics;
