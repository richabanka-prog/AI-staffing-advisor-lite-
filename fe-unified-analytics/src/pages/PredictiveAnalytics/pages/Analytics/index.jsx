import { endOfMonth, endOfWeek, parse, startOfMonth, startOfWeek } from "date-fns";
import { useEffect, useMemo, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { User, UserRoundCog, Atom } from "lucide-react";
import { Typography } from "@mui/material";

import Tab from "../../../../components/common/Tab";
import AdvancedFilters from "../../components/AdvancedFilters";
import AddFiltersButton from "./components/AddFiltersButton";
import { getFilterSections } from "./components/AddFiltersButton/configs";
import { AnalyticsWrapper, FiltersContainer, SubTabsContainer, SubTabLabel } from "./styles";

import RecruitersView from "./views/RecruitersView";
import OrdersView from "./views/OrdersView";
import WorkforcePlanningView from "./views/WorkforcePlanningView";
import ProgrammaticIntelligenceView from "./views/ProgrammaticIntelligenceView";

import { ANALYTICS_ORDERS_PARAMS, stripLocalFilterParams } from "../Overview/redirectHelpers";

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
import useFilterValueCatalog from "../../hooks/useFilterValueCatalog";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
import { formatDate } from "../../../../utils/dateHelpers";
import Mixpanel from "../../../../services/MixPanel";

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

  const { globalFilters, isPALiteMode } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      isPALiteMode: state.isPALiteMode,
    }))
  );

  const SUB_TABS = useMemo(
    () =>
      isPALiteMode
        ? [
            {
              title: "Orders",
              value: "orders",
              iconSrc: "/work_outline_24px.svg",
            },
            {
              title: "Programmatic Intelligence",
              value: "programmatic-intelligence",
              Icon: Atom,
            },
            {
              title: "Workforce Planning",
              value: "workforce-planning",
              Icon: UserRoundCog,
            },
          ]
        : [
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
          ],
    [isPALiteMode]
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

  // Shared PERSONA-SCOPED filter_value_catalog (one fetch per persona, cached across tabs; refetches
  // on persona change). Drives the TOP advanced-filter bar's Client/Cost center/Region options so
  // every persona — incl. Manager — gets populated dropdowns (the V1 `suggestions` endpoint returned
  // nothing for Manager). See hooks/useFilterValueCatalog.
  const { filterCatalog, parseCatalogValues } = useFilterValueCatalog({
    selectedPersonaType,
    selectedPersona,
  });

  // Catalog-backed client/costCenter/region arrays, keyed the way getOptions expects. Merged OVER
  // the V1 suggestions so the bar prefers the catalog but still works if the catalog is absent.
  const catalogAdvancedValues = useMemo(
    () => ({
      client: parseCatalogValues("Client Values"),
      costCenter: parseCatalogValues("Cost Center Values"),
      region: parseCatalogValues("Region Values"),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filterCatalog]
  );

  const mergeCatalogValues = (base) => {
    const out = { ...(base || {}) };
    Object.entries(catalogAdvancedValues).forEach(([key, values]) => {
      if (values?.length) out[key] = values;
    });
    return out;
  };

  const { data: { data: { data: clientDateRange = [] } = {} } = {} } =
    useFetchPredictiveAnalyticsDateRange(buildDateRangePayload({ filters: globalFilters }));

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions({
      suggestions: mergeCatalogValues(suggestions),
      allSuggestions: mergeCatalogValues(allSuggestions),
      advancedFilters,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    JSON.stringify(suggestions),
    JSON.stringify(allSuggestions),
    JSON.stringify(catalogAdvancedValues),
    advancedFilters,
  ]);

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

  // Persona-change filter reset is handled by remounting <Analytics> via a `key` in
  // PredictiveAnalytics/index.jsx — a fresh mount restarts localFilters at its default (null →
  // getLocalFilters() below), so a "+ Add filters" selection (client / riskGroupLabel) applied
  // under the old persona never rides into the new persona's payload. The CTA-seed effect below
  // still runs once on (re)mount. (Replaces the former useResetFiltersOnPersonaChange hook.)

  // Seed localFilters from the Orders-namespaced URL params written by CTAs
  // (ANALYTICS_ORDERS_PARAMS.*) — both cross-tab (Overview→Orders, fresh Analytics mount) AND
  // intra-Analytics (Recruiters/WFP→Orders, where <Analytics> does NOT remount — only the child
  // <Route> swaps). The earlier once-per-mount guard meant an intra-Analytics CTA's freshly-written
  // params were never consumed (the effect had already run on mount). So this now RE-RUNS whenever
  // an Orders param appears: it reads them into localFilters and strips them. Stripping removes the
  // params, so the effect is self-terminating (it won't re-fire once consumed).
  //
  // Signature of the currently-present Orders params — the effect runs whenever it changes from
  // empty→present (and the strip then drives it back to empty).
  const ordersParamsSignature = Object.values(ANALYTICS_ORDERS_PARAMS)
    .map((paramName) => `${paramName}=${searchParams.get(paramName) ?? ""}`)
    .join("&");
  const ordersSeedInitRef = useRef(false);
  useEffect(() => {
    // Read ONLY this sub-tab's namespaced redirect params (Orders). Each maps to the localFilters
    // key it lands on (incl. breakdownByMetric for the "Breakdown by" widget and jobCategory as a
    // removable "+ Add filters" chip). Distinct names mean no other sub-tab can read or strip these.
    const incomingLocal = {};
    Object.entries(ANALYTICS_ORDERS_PARAMS).forEach(([stateKey, paramName]) => {
      const v = searchParams.get(paramName);
      if (v) incomingLocal[stateKey] = v;
    });

    const hasIncoming = Object.keys(incomingLocal).length > 0;

    // Nothing to do after the initial mount once there are no Orders params present — avoids a
    // redundant setSearchParams on every unrelated URL change.
    if (!hasIncoming && ordersSeedInitRef.current) return;

    if (hasIncoming) {
      // Client / Cost center / Region belong to the TOP global advanced-filter bar (the only 3
      // fields it owns), NOT the per-sub-tab "+ Add filters". A CTA (e.g. the Overview "Order
      // performance breakdown" segment click) seeds them as Orders local params; route those into
      // `advancedFilters` so they SHOW as chips in the top bar (and still reach the payload via
      // combinedFilters' advancedFilters reduce). Everything else (riskGroupLabel / orderPurpose /
      // breakdownByMetric / recruiterIdFilter / jobCategory) stays in localFilters as before.
      const TOP_BAR_FIELDS = ["client", "costCenter", "region"];
      const topBarChips = [];
      const localOnly = {};
      Object.entries(incomingLocal).forEach(([key, value]) => {
        if (TOP_BAR_FIELDS.includes(key)) {
          const section = advancedFilterOptions?.find((o) => o.field === key);
          topBarChips.push({
            key: section?.name || key,
            matcher: "is",
            value,
            field: key,
            label: String(value).toLowerCase(),
          });
        } else {
          localOnly[key] = value;
        }
      });

      if (Object.keys(localOnly).length) {
        setLocalFilters((lf) => ({ ...(lf || {}), ...localOnly }));
      }
      if (topBarChips.length && onAdvancedFiltersChange) {
        // Merge with existing chips, replacing any same-field chip (don't duplicate client).
        const existing = (advancedFilters || []).filter(
          (f) => !topBarChips.some((c) => c.field === f.field)
        );
        onAdvancedFiltersChange([...existing, ...topBarChips]);
      }
    }

    // Clear-on-consume: strip this sub-tab's params (always on the first mount even when none were
    // present, so a redirect that wrote Orders params can never leave them in the URL when the user
    // lands on a different sub-tab first; and after every consume). Use the FUNCTIONAL updater (not
    // a captured `searchParams` snapshot) so this commutes with the concurrent ?highlight= clear
    // from useScrollHighlight — each deletes only its own keys from the live params.
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.values(ANALYTICS_ORDERS_PARAMS).forEach((k) => next.delete(k));
        return next;
      },
      { replace: true }
    );

    ordersSeedInitRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ordersParamsSignature]);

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
    if (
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

  const recruitersViewProps = {
    advancedFilters,
    advancedFilterOptions,
    onOrderClick,
    localFilters,
    selectedDate,
    clientDateRange,
    dateRange,
    onDateChange,
    handleFilterChange,
    selectedPersonaType,
    selectedPersona,
    suggestions: allSuggestions,
    managers,
    recruiters,
  };

  const ordersViewProps = {
    advancedFilters,
    advancedFilterOptions,
    onOrderClick,
    localFilters,
    selectedDate,
    clientDateRange,
    // Date Range Selector now lives in the Orders sub-tab's local-filter row.
    dateRange,
    onDateChange,
    handleFilterChange,
    selectedPersonaType,
    selectedPersona,
    suggestions: allSuggestions,
    managers,
    recruiters,
  };

  const programmaticIntelligenceViewProps = {
    advancedFilters,
    advancedFilterOptions,
    onAdvancedFiltersChange,
    localFilters,
    selectedDate,
    clientDateRange,
    dateRange,
    onDateChange,
    handleFilterChange,
    selectedPersonaType,
    selectedPersona,
    suggestions: allSuggestions,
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
        {/* Date Range Selector moved into the Orders sub-tab's local-filter row
            (see OrdersView) — it is only relevant there. */}
      </FiltersContainer>
      <SubTabsContainer>
        <Tab
          options={tabOptions}
          displayKey="title"
          valueKey="value"
          selected={activeSubTab}
          onTabChange={(item) => {
            // Strip every sub-tab's local-filter params before switching so the destination
            // sub-tab never inherits another's stale local filters (e.g. Orders→Recruiters).
            const search = stripLocalFilterParams(location.search).toString();
            navigate({ pathname: item.value, search: search ? `?${search}` : "" });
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
        {!isPALiteMode && (
          <Route path="recruiters" element={<RecruitersView {...recruitersViewProps} />} />
        )}
        <Route index element={<OrdersView {...ordersViewProps} />} />
        <Route path="orders" element={<OrdersView {...ordersViewProps} />} />
        {isPALiteMode && (
          <Route
            path="programmatic-intelligence"
            element={<ProgrammaticIntelligenceView {...programmaticIntelligenceViewProps} />}
          />
        )}
        <Route
          path="workforce-planning"
          element={<WorkforcePlanningView {...workforcePlanningViewProps} />}
        />
      </Routes>
    </AnalyticsWrapper>
  );
};

export default Analytics;
