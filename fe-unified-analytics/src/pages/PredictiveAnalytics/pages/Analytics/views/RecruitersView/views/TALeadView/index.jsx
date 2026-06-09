import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { FileUser, Briefcase } from "lucide-react";

import { useFetchWidgetsData } from "../../../../../../../../api/common";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../../../../../stores/global";
import { useScrollHighlight } from "../../../../../../../../utils/useScrollHighlight";

import KpiTrendCard from "../../../../components/KpiTrendCard";
import OverloadedRecruiterBy from "../../components/OverloadedRecruiterBy";
import RecruitersComparisonScatter from "../../components/RecruitersComparisonScatter";
import RecruiterBandwidthDistribution from "../../components/RecruiterBandwidthDistribution";
import AllRecruitersInTeamTable from "../../components/AllRecruitersInTeamTable";

import { HighlightTarget } from "../../../../styles";
import { SCROLL_TARGETS } from "../../../../scrollTargets";
import {
  ANALYTICS_RECRUITERS_PARAMS,
  buildRecruitersTabUrl,
} from "../../../../../Overview/redirectHelpers";

import { ViewWrapper, RowFlex } from "../../styles";
import {
  WIDGET_IDS,
  buildKpiQueryEntry,
  buildCombinedFilters,
  useRecruitersWidgetIdMap,
} from "../../helpers";
import AddFiltersButton from "../../../../components/AddFiltersButton";
import LocalFilterChips from "../../../../components/AddFiltersButton/LocalFilterChips";
import { getFilterSections } from "../../../../components/AddFiltersButton/configs";

const TALeadView = ({
  selectedPersona,
  selectedPersonaType,
  managers = [],
  recruiters = [],
  suggestions = {},
  advancedFilters,
}) => {
  const { weekStart } = useGlobalDataStore(useShallow((state) => ({ weekStart: state.weekStart })));

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({ globalFilters: state.globalFilters }))
  );

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [localFilters, setLocalFilters] = useState({});

  // A persona change remounts the Analytics subtree via the `key` on <Analytics>
  // (PredictiveAnalytics/index.jsx), so this view restarts with localFilters = {} and no stale
  // dropdown selection (e.g. the scatter's injected managerId) rides into the new persona's
  // payload. No reset hook needed.

  // OverloadedRecruiterBy bar click → redirect to the Recruiters sub-tab filtered
  // to the clicked dimension value. `orderCategory` maps to the jobCategory param.
  const handleOverloadedBarClick = useCallback(
    ({ dimension, value }) => {
      if (!value) return;
      const args = {
        baseSearchParams: searchParams,
        highlight: SCROLL_TARGETS.ALL_RECRUITERS_TABLE,
      };
      if (dimension === "orderCategory") args.jobCategory = value;
      else args[dimension] = value; // client | costCenter | region
      navigate(buildRecruitersTabUrl(args));
    },
    [navigate, searchParams]
  );

  const handleFilterChange = useCallback(({ field, value }) => {
    setLocalFilters((prev) => {
      if (value === null || value === undefined || value === "") {
        if (!(field in prev)) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      }
      if (prev[field] === value) return prev;
      return { ...prev, [field]: value };
    });
  }, []);

  // Seed localFilters from URL params written by Overview-tab CTAs.
  const seedAppliedRef = useRef(false);
  useEffect(() => {
    if (seedAppliedRef.current) return;
    const incoming = {};
    Object.entries(ANALYTICS_RECRUITERS_PARAMS).forEach(([stateKey, paramKey]) => {
      const v = searchParams.get(paramKey);
      if (v) incoming[stateKey] = v;
    });
    if (Object.keys(incoming).length) {
      setLocalFilters((prev) => ({ ...prev, ...incoming }));
    }
    // Clear-on-consume: ALWAYS strip this sub-tab's params on first mount (even when none were
    // present) so a redirect can never leave Recruiters params in the URL. Functional updater so
    // it commutes with the concurrent ?highlight= clear (each deletes only its own keys).
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.values(ANALYTICS_RECRUITERS_PARAMS).forEach((k) => next.delete(k));
        return next;
      },
      { replace: true }
    );
    seedAppliedRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filters = useMemo(
    () =>
      buildCombinedFilters({
        globalFilters,
        selectedPersonaType,
        selectedPersona,
        weekStart,
        localFilters,
        advancedFilters,
      }),
    [globalFilters, selectedPersonaType, selectedPersona, weekStart, localFilters, advancedFilters]
  );

  // Each "All Managers" dropdown scopes its filter to only its own widget. The two
  // dropdowns are independent and never write into the shared localFilters, so the
  // manager selection never leaks into the KPI cards, OverloadedBy, or the table.
  const [scatterManagerId, setScatterManagerId] = useState(null);
  const [bandwidthManagerId, setBandwidthManagerId] = useState(null);

  const { idMap } = useRecruitersWidgetIdMap(selectedPersonaType);

  const widgetsToFetch = useMemo(
    () => [
      WIDGET_IDS.ACTIVE_RECRUITER,
      WIDGET_IDS.AVG_ORDERS_TREND,
      WIDGET_IDS.OVERLOADED_TREND,
      WIDGET_IDS.OVERLOADED_BY,
      WIDGET_IDS.RECRUITERS_COMPARISON,
      WIDGET_IDS.RECRUITER_BANDWIDTH_DISTRIBUTION,
    ],
    []
  );

  const kpiQueries = useMemo(
    () =>
      widgetsToFetch
        .map((baseId) => ({ baseId, widgetId: idMap[baseId] }))
        .filter((w) => !!w.widgetId)
        .map(({ baseId, widgetId }) => {
          // Inject managerId only into the widget that owns the dropdown, so the
          // manager filter scopes to that single widget's API call.
          let localParams = {};
          if (baseId === WIDGET_IDS.RECRUITERS_COMPARISON && scatterManagerId) {
            localParams = { managerId: scatterManagerId };
          } else if (baseId === WIDGET_IDS.RECRUITER_BANDWIDTH_DISTRIBUTION && bandwidthManagerId) {
            localParams = { managerId: bandwidthManagerId };
          }
          return buildKpiQueryEntry({ filters, widgetId, localParams });
        })
        .filter(Boolean),
    [filters, idMap, widgetsToFetch, scatterManagerId, bandwidthManagerId]
  );

  const responses = useFetchWidgetsData(kpiQueries);

  const byId = useMemo(() => {
    const out = {};
    widgetsToFetch.forEach((baseId) => {
      const resolved = idMap[baseId];
      if (!resolved) {
        out[baseId] = [];
        return;
      }
      const idx = kpiQueries.findIndex((q) => q.apiIdentifier === resolved);
      out[baseId] = idx >= 0 ? responses[idx]?.data?.data?.data || [] : [];
    });
    return out;
  }, [kpiQueries, responses, idMap, widgetsToFetch]);

  const loaders = useMemo(() => {
    const out = {};
    widgetsToFetch.forEach((baseId) => {
      const resolved = idMap[baseId];
      if (!resolved) {
        out[baseId] = true;
        return;
      }
      const idx = kpiQueries.findIndex((q) => q.apiIdentifier === resolved);
      const r = idx >= 0 ? responses[idx] : null;
      out[baseId] = !!(r?.isPending || r?.isFetching);
    });
    return out;
  }, [kpiQueries, responses, idMap, widgetsToFetch]);

  const filterSections = useMemo(
    () => getFilterSections({ persona: "ta_lead", tab: "recruiters" }),
    []
  );

  const isAnyLoading = Object.values(loaders).some(Boolean);
  const { registerTarget, highlightedId } = useScrollHighlight({ ready: !isAnyLoading });

  return (
    <ViewWrapper>
      {filterSections?.length ? (
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <AddFiltersButton
            sections={filterSections}
            value={localFilters}
            suggestions={suggestions}
            managers={managers}
            recruiters={recruiters}
            onFilterChange={handleFilterChange}
          />
          <LocalFilterChips
            sections={filterSections}
            value={localFilters}
            suggestions={suggestions}
            managers={managers}
            recruiters={recruiters}
            onFilterChange={handleFilterChange}
          />
        </div>
      ) : null}
      <RowFlex>
        <KpiTrendCard
          data={byId[WIDGET_IDS.ACTIVE_RECRUITER]}
          isLoading={loaders[WIDGET_IDS.ACTIVE_RECRUITER]}
          title="Total active recruiters"
          icon={<FileUser size={18} />}
          iconColor="#C62828"
          valueKey={["Active Recruiter", "active_recruiter", "active_recruiters"]}
          dateKey={["Event Date", "event Date", "event_date"]}
          prevCurrentKey={["Prev Current", "prev_current"]}
          overallKey={["total_active_recruiter", "overall_active_recruiter"]}
          aggregation="averageByPhase"
        />
        <KpiTrendCard
          data={byId[WIDGET_IDS.AVG_ORDERS_TREND]}
          isLoading={loaders[WIDGET_IDS.AVG_ORDERS_TREND]}
          title="Avg orders per recruiter"
          icon={<Briefcase size={18} />}
          iconColor="#388E3C"
          valueKey="avg_active_orders_per_recruiter"
          dateKey="event Date"
          prevCurrentKey="prev_current"
          overallKey="overall_orders_per_recruiter"
          aggregation="averageByPhase"
          format="decimal1"
        />
        <KpiTrendCard
          data={byId[WIDGET_IDS.OVERLOADED_TREND]}
          isLoading={loaders[WIDGET_IDS.OVERLOADED_TREND]}
          title="Overloaded recruiters"
          icon={<Briefcase size={18} />}
          iconColor="#D32F2F"
          valueKey="recruiter_count"
          dateKey="event Date"
          prevCurrentKey="prev_current"
          overallKey={["total_overloaded_recruiters", "overall_overloaded_recruiters"]}
          aggregation="averageByPhase"
          diffType="reverse"
        />
      </RowFlex>

      <HighlightTarget
        ref={registerTarget(SCROLL_TARGETS.OVERLOADED_RECRUITER_BY)}
        data-highlighted={
          highlightedId === SCROLL_TARGETS.OVERLOADED_RECRUITER_BY ? "true" : undefined
        }
      >
        <RowFlex>
          <OverloadedRecruiterBy
            data={byId[WIDGET_IDS.OVERLOADED_BY]}
            isLoading={loaders[WIDGET_IDS.OVERLOADED_BY]}
            onFilterChange={handleFilterChange}
            onBarClick={handleOverloadedBarClick}
          />
        </RowFlex>
      </HighlightTarget>

      <HighlightTarget
        ref={registerTarget(SCROLL_TARGETS.ACTIVE_RECRUITERS_COMPARISON)}
        data-highlighted={
          highlightedId === SCROLL_TARGETS.ACTIVE_RECRUITERS_COMPARISON ? "true" : undefined
        }
      >
        <RowFlex>
          <RecruitersComparisonScatter
            data={byId[WIDGET_IDS.RECRUITERS_COMPARISON]}
            isLoading={loaders[WIDGET_IDS.RECRUITERS_COMPARISON]}
            presets={["fp_vs_ttf"]}
            subtitle="See how the team's recruiters stack up against others in fill rate and time to fill."
            showManagersDropdown
            managers={managers}
            selectedManagerId={scatterManagerId}
            onSelectManager={setScatterManagerId}
            singleSeries
          />
          <RecruiterBandwidthDistribution
            data={byId[WIDGET_IDS.RECRUITER_BANDWIDTH_DISTRIBUTION]}
            isLoading={loaders[WIDGET_IDS.RECRUITER_BANDWIDTH_DISTRIBUTION]}
            subtitle="See how recruiter bandwidth is spread across all teams."
            showManagersDropdown
            managers={managers}
            selectedManagerId={bandwidthManagerId}
            onSelectManager={setBandwidthManagerId}
          />
        </RowFlex>
      </HighlightTarget>

      <HighlightTarget
        ref={registerTarget(SCROLL_TARGETS.ALL_RECRUITERS_TABLE)}
        data-highlighted={
          highlightedId === SCROLL_TARGETS.ALL_RECRUITERS_TABLE ? "true" : undefined
        }
      >
        <RowFlex>
          <AllRecruitersInTeamTable
            widgetId={idMap[WIDGET_IDS.ALL_RECRUITERS_TABLE]}
            filters={filters}
            selectedPersonaType={selectedPersonaType}
          />
        </RowFlex>
      </HighlightTarget>
    </ViewWrapper>
  );
};

export default TALeadView;
