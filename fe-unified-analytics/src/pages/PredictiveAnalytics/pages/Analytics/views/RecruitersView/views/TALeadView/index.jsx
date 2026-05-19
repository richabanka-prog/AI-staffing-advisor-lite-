import { useCallback, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { FileUser, Briefcase } from "lucide-react";

import { useFetchWidgetsData } from "../../../../../../../../api/common";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../../../../../stores/global";

import KpiTrendCard from "../../../../components/KpiTrendCard";
import OverloadedRecruiterBy from "../../components/OverloadedRecruiterBy";
import RecruitersComparisonScatter from "../../components/RecruitersComparisonScatter";
import RecruiterBandwidthDistribution from "../../components/RecruiterBandwidthDistribution";
import AllRecruitersInTeamTable from "../../components/AllRecruitersInTeamTable";

import { ViewWrapper, RowFlex } from "../../styles";
import {
  WIDGET_IDS,
  buildKpiQueryEntry,
  buildCombinedFilters,
  useRecruitersWidgetIdMap,
} from "../../helpers";
import AddFiltersButton from "../../../../components/AddFiltersButton";
import { getFilterSections } from "../../../../components/AddFiltersButton/configs";

const TALeadView = ({ selectedPersona, selectedPersonaType, managers = [] }) => {
  const { weekStart } = useGlobalDataStore(useShallow((state) => ({ weekStart: state.weekStart })));

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({ globalFilters: state.globalFilters }))
  );

  const [localFilters, setLocalFilters] = useState({});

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

  const filters = useMemo(
    () =>
      buildCombinedFilters({
        globalFilters,
        selectedPersonaType,
        selectedPersona,
        weekStart,
        localFilters,
      }),
    [globalFilters, selectedPersonaType, selectedPersona, weekStart, localFilters]
  );

  const selectedManagerId = localFilters?.managerId || null;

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

  const filterSections = useMemo(
    () => getFilterSections({ persona: "ta_lead", tab: "recruiters" }),
    []
  );

  return (
    <ViewWrapper>
      {filterSections?.length ? (
        <div style={{ display: "flex", alignItems: "center" }}>
          <AddFiltersButton sections={filterSections} />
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

      <RowFlex>
        <OverloadedRecruiterBy
          data={byId[WIDGET_IDS.OVERLOADED_BY]}
          isLoading={loaders[WIDGET_IDS.OVERLOADED_BY]}
          onFilterChange={handleFilterChange}
        />
      </RowFlex>

      <RowFlex>
        <RecruitersComparisonScatter
          data={byId[WIDGET_IDS.RECRUITERS_COMPARISON]}
          isLoading={loaders[WIDGET_IDS.RECRUITERS_COMPARISON]}
          presets={["fp_vs_ttf"]}
          showManagersDropdown
          managers={managers}
          selectedManagerId={selectedManagerId}
          onSelectManager={(id) => handleFilterChange({ field: "managerId", value: id })}
          singleSeries
        />
        <RecruiterBandwidthDistribution
          data={byId[WIDGET_IDS.RECRUITER_BANDWIDTH_DISTRIBUTION]}
          isLoading={loaders[WIDGET_IDS.RECRUITER_BANDWIDTH_DISTRIBUTION]}
          showManagersDropdown
          managers={managers}
          selectedManagerId={selectedManagerId}
          onSelectManager={(id) => handleFilterChange({ field: "managerId", value: id })}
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

export default TALeadView;
