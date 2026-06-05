import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { Building, Briefcase, UserPlus, UserMinus } from "lucide-react";

import { useFetchWidgetsData } from "../../../../../../../../api/common";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../../../../../stores/global";
import { useScrollHighlight } from "../../../../../../../../utils/useScrollHighlight";

import KpiTrendCard from "../../../../components/KpiTrendCard";
import RecruitersComparisonScatter from "../../components/RecruitersComparisonScatter";
import YourOrdersByBar from "../../components/YourOrdersByBar";
import HiringFunnelVsBenchmark from "../../components/HiringFunnelVsBenchmark";
import AllRecruitersInTeamTable from "../../components/AllRecruitersInTeamTable";

import { HighlightTarget } from "../../../../styles";
import { SCROLL_TARGETS } from "../../../../scrollTargets";
import { ANALYTICS_RECRUITERS_PARAMS } from "../../../../../Overview/redirectHelpers";

import { ViewWrapper, RowFlex } from "../../styles";
import {
  WIDGET_IDS,
  buildKpiQueryEntry,
  buildCombinedFilters,
  useRecruitersWidgetIdMap,
} from "../../helpers";

const RecruiterView = ({ selectedPersona, selectedPersonaType, advancedFilters }) => {
  const { weekStart } = useGlobalDataStore(useShallow((state) => ({ weekStart: state.weekStart })));

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({ globalFilters: state.globalFilters }))
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [localFilters, setLocalFilters] = useState({});

  // A persona change (incl. Recruiter 1 -> Recruiter 2) remounts the Analytics subtree via the `key`
  // on <Analytics> (PredictiveAnalytics/index.jsx), so this view restarts with localFilters = {} and
  // no stale dropdown selection rides into the new persona's payload. No reset hook needed.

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

  const { idMap } = useRecruitersWidgetIdMap(selectedPersonaType);

  const widgetsToFetch = useMemo(
    () => [
      WIDGET_IDS.TOTAL_CLIENTS,
      WIDGET_IDS.TOTAL_ORDER_CATEGORIES,
      WIDGET_IDS.TOTAL_HIRES,
      WIDGET_IDS.WITHDRAWAL_RATE,
      WIDGET_IDS.RECRUITERS_COMPARISON,
      WIDGET_IDS.RECRUITER_ORDERS_BY,
      WIDGET_IDS.RECRUITER_HIRING_FUNNEL,
    ],
    []
  );

  const kpiQueries = useMemo(
    () =>
      widgetsToFetch
        .map((baseId) => ({ baseId, widgetId: idMap[baseId] }))
        .filter((w) => !!w.widgetId)
        .map(({ widgetId }) => buildKpiQueryEntry({ filters, widgetId }))
        .filter(Boolean),
    [filters, idMap, widgetsToFetch]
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

  const isAnyLoading = Object.values(loaders).some(Boolean);
  const { registerTarget, highlightedId } = useScrollHighlight({ ready: !isAnyLoading });

  return (
    <ViewWrapper>
      <RowFlex>
        <KpiTrendCard
          data={byId[WIDGET_IDS.TOTAL_CLIENTS]}
          isLoading={loaders[WIDGET_IDS.TOTAL_CLIENTS]}
          title="Total clients"
          icon={<Building size={18} />}
          iconColor="#C62828"
          valueKey="total_clients"
          dateKey="event Date"
          prevCurrentKey="prev_current"
          overallKey="overall_total_clients"
          aggregation="latest"
        />
        <KpiTrendCard
          data={byId[WIDGET_IDS.TOTAL_ORDER_CATEGORIES]}
          isLoading={loaders[WIDGET_IDS.TOTAL_ORDER_CATEGORIES]}
          title="Total order categories"
          icon={<Briefcase size={18} />}
          iconColor="#388E3C"
          valueKey="order_categories"
          dateKey="event Date"
          prevCurrentKey="prev_current"
          overallKey="overall_total_categories"
          aggregation="latest"
        />
        <KpiTrendCard
          data={byId[WIDGET_IDS.TOTAL_HIRES]}
          isLoading={loaders[WIDGET_IDS.TOTAL_HIRES]}
          title="Total hires"
          icon={<UserPlus size={18} />}
          iconColor="#304FFE"
          valueKey="total_hires"
          dateKey="event Date"
          prevCurrentKey="prev_current"
          benchmarkKey="benchmark_hires"
          showBenchmark
          hideBenchmarkSeries
          hideDiff
          overallKey="overall_total_hires"
          aggregation="latest"
          format="number"
        />
        <KpiTrendCard
          data={byId[WIDGET_IDS.WITHDRAWAL_RATE]}
          isLoading={loaders[WIDGET_IDS.WITHDRAWAL_RATE]}
          title="Withdrawal rate"
          icon={<UserMinus size={18} />}
          iconColor="#D32F2F"
          valueKey="withdrawal_rate"
          dateKey="event Date"
          prevCurrentKey="prev_current"
          benchmarkKey="benchmark_withdrawal_rate"
          showBenchmark
          hideBenchmarkSeries
          hideDiff
          overallKey="overall_withdrawal_rate"
          aggregation="latest"
          format="percent"
          diffType="reverse"
        />
      </RowFlex>

      <RowFlex>
        <HighlightTarget
          ref={registerTarget(SCROLL_TARGETS.ACTIVE_RECRUITERS_COMPARISON)}
          data-highlighted={
            highlightedId === SCROLL_TARGETS.ACTIVE_RECRUITERS_COMPARISON ? "true" : undefined
          }
        >
          <RecruitersComparisonScatter
            data={byId[WIDGET_IDS.RECRUITERS_COMPARISON]}
            isLoading={loaders[WIDGET_IDS.RECRUITERS_COMPARISON]}
            title="Active recruiters comparison"
            subtitle="See how you stack up against other recruiters in your team."
            presets={["fp_vs_ttf", "wd_vs_hires"]}
            teamLegendLabel="You"
            otherLegendLabel="Other recruiters"
          />
        </HighlightTarget>
        <HighlightTarget
          ref={registerTarget(SCROLL_TARGETS.YOUR_ORDERS_BY)}
          data-highlighted={highlightedId === SCROLL_TARGETS.YOUR_ORDERS_BY ? "true" : undefined}
        >
          <YourOrdersByBar
            data={byId[WIDGET_IDS.RECRUITER_ORDERS_BY]}
            isLoading={loaders[WIDGET_IDS.RECRUITER_ORDERS_BY]}
            onFilterChange={handleFilterChange}
          />
        </HighlightTarget>
      </RowFlex>

      <RowFlex>
        <HiringFunnelVsBenchmark
          data={byId[WIDGET_IDS.RECRUITER_HIRING_FUNNEL]}
          isLoading={loaders[WIDGET_IDS.RECRUITER_HIRING_FUNNEL]}
        />
      </RowFlex>

      <RowFlex>
        <AllRecruitersInTeamTable
          widgetId={idMap[WIDGET_IDS.ALL_RECRUITERS_TABLE]}
          filters={filters}
          selectedPersonaType={selectedPersonaType}
        />
      </RowFlex>
    </ViewWrapper>
  );
};

export default RecruiterView;
