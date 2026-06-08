import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, ExternalLink, Repeat, Search, ArrowUpDown } from "lucide-react";
import { Typography } from "@mui/material";

import { useFetchWidgetData } from "../../../../../../../../api/common";
import { PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../../../../../constants/AppConstants";
import {
  buildOrdersTabUrl,
  buildInsightsTabUrl,
  buildWorkforcePlanningUrl,
  WFP_TABLE_TABS,
} from "../../../../../Overview/redirectHelpers";
import { SCROLL_TARGETS } from "../../../../scrollTargets";
import { translateIdFilters } from "../../helpers";
import WidgetLoader from "../../../../../../../../components/common/WidgetLoader";
import Dropdown from "../../../../../../../../components/common/Dropdown";
import MagicAiIcon from "../../../../../../components/MagicAiIcon";
import LightTooltip from "../../../../../../components/LightTooltip";

import {
  Card,
  Header,
  HeaderLeft,
  Title,
  Subtitle,
  HeaderControls,
  SearchBox,
  SearchInput,
  TableScroll,
  Table,
  Thead,
  Tbody,
  Th,
  Tr,
  Td,
  RecruiterCell,
  ActionsCell,
  InsightsChip,
  GradientText,
  IconButton,
  RepeatBadge,
  RepeatCount,
  BandwidthBadge,
  PaginationBar,
  PaginationLeft,
  PageSizeSelect,
  PageInfo,
  PageButton,
  EmptyState,
} from "./styles";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

const BANDWIDTH_OPTIONS = [
  // "All bandwidth" has a null id so the request-filter guard (bandwidth?.id) omits the
  // `bandwidth` key from the payload → default, unfiltered table response.
  { id: null, value: "All bandwidths" },
  { id: "optimal", value: "Optimal" },
  { id: "stretched", value: "Stretched" },
  { id: "underutilized", value: "Underutilized" },
  { id: "overloaded", value: "Overloaded" },
];

// Column key (state) → API sortBy enum value
const SORT_BY_API_MAP = {
  recruiter_name: "recruiterName",
  recruiter_email: "recruiterEmail",
  bandwidth: "bandwidthStatus",
  active_orders: "activeOrders",
  risky_orders: "riskyOrders",
  clients: "clientsCount",
  order_category_count: "orderCategoryCount",
  avg_fill_probability: "avgFillProbability",
  avg_time_to_fill: "avgTimeToFill",
  total_hires: "totalHires",
  withdrawal_count: "withdrawalCount",
  reallocation_recommendations: "reallocationRecommendations",
};

const fmtPercent = (v) => {
  const n = parseFloat(v);
  if (!Number.isFinite(n)) return "—";
  return `${(n * 100).toFixed(1)}%`;
};

const fmtDays = (v) => {
  const n = parseFloat(v);
  if (!Number.isFinite(n)) return "—";
  return `${Math.round(n)}d`;
};

const fmtInt = (v) => {
  const n = parseFloat(v);
  if (!Number.isFinite(n)) return "—";
  return Math.round(n).toString();
};

const capitalizeBandwidth = (status) => {
  if (!status) return "";
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
};

const SortChevrons = () => <ArrowUpDown size={14} strokeWidth={1.75} color="#94A3B8" />;

const AllRecruitersInTeamTable = ({ widgetId, filters, selectedPersonaType, enabled = true }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Per-row actions: open recruiter → Orders sub-tab filtered to that recruiter;
  // insights → Insights tab scoped to the recruiter; reallocation → Workforce
  // Planning with the recruiter filter + Reallocation table tab preselected.
  const handleAction = (action, recruiterId) => {
    // No real identifier on the row → don't navigate with a bogus filter value.
    if (!recruiterId) return;
    if (action === "insights") {
      navigate(buildInsightsTabUrl({ baseSearchParams: searchParams, recruiterId }));
    } else if (action === "external-link") {
      // "Open recruiter" → Orders sub-tab with the recruiter filter applied page-wide; no widget
      // highlight (the recruiter scopes the whole page, so nothing specific to scroll to).
      navigate(
        buildOrdersTabUrl({
          baseSearchParams: searchParams,
          recruiterIdFilter: recruiterId,
        })
      );
    } else if (action === "reallocation") {
      navigate(
        buildWorkforcePlanningUrl({
          baseSearchParams: searchParams,
          recruiterIdFilter: recruiterId,
          tableTab: WFP_TABLE_TABS.REALLOCATION,
          highlight: SCROLL_TARGETS.WORKFORCE_RECRUITER_TABLE,
        })
      );
    }
  };

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  // Default to "All bandwidth" (null id → no bandwidth filter in the payload).
  const [bandwidth, setBandwidth] = useState(BANDWIDTH_OPTIONS[0]);
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, bandwidth, pageSize]);

  const handleSort = (key) => {
    if (sortKey === key) {
      const next = sortDir === "asc" ? "desc" : sortDir === "desc" ? null : "asc";
      if (next === null) setSortKey(null);
      setSortDir(next);
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const requestFilters = useMemo(
    () => ({
      // Translate the local managerIdFilter/recruiterIdFilter into the BE keys managerId/recruiterId
      // (this table is not the scatter, so it always translates — raw *IdFilter never hits the BE).
      ...translateIdFilters(filters || {}),
      ...(debouncedSearch ? { searchFilter: debouncedSearch } : {}),
      ...(bandwidth?.id ? { bandwidth: bandwidth.id } : {}),
      pageNumber: page,
      pageSize,
      ...(sortKey && sortDir
        ? {
            sortBy: SORT_BY_API_MAP[sortKey] || sortKey,
            sortOrder: sortDir.toUpperCase(),
          }
        : {}),
    }),
    [filters, debouncedSearch, bandwidth, page, pageSize, sortKey, sortDir]
  );

  const queryKey = useMemo(() => [widgetId, requestFilters], [widgetId, requestFilters]);

  const { data: { data: { data: rows = [] } = {} } = {}, isPending } = useFetchWidgetData({
    queryKey,
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
    apiIdentifier: widgetId,
    payload: { filters: requestFilters },
    enabled: !!widgetId && !!filters && enabled,
  });

  const totalCount = rows?.[0]?.total_count ?? rows?.length ?? 0;
  const maxPage = Math.max(1, Math.ceil(totalCount / pageSize));
  const rangeStart = rows.length ? (page - 1) * pageSize + 1 : 0;
  const rangeEnd = Math.min(page * pageSize, totalCount);
  const canPrev = page > 1;
  const canNext = page < maxPage;

  const showManagerCol = selectedPersonaType === "ta_lead";
  const showActions = selectedPersonaType === "ta_lead" || selectedPersonaType === "manager";
  const showAllActions = selectedPersonaType === "manager"; // Insights + link + reallocation
  const showLinkOnly = selectedPersonaType === "ta_lead"; // link only

  // Build column list dynamically based on persona.
  const columns = useMemo(() => {
    const cols = [{ key: "recruiter_name", label: "Recruiter name", sortable: true }];
    if (showActions) {
      cols.push({ key: "actions", label: "", sortable: false, isActions: true });
    }
    cols.push({ key: "bandwidth", label: "Bandwidth", sortable: true });
    if (showManagerCol) {
      cols.push({ key: "managerName", label: "Manager", sortable: true });
    }
    cols.push(
      { key: "clients", label: "Clients", sortable: true },
      { key: "order_category_count", label: "Order Categories", sortable: true },
      { key: "active_orders", label: "Active orders", sortable: true },
      { key: "risky_orders", label: "Risky orders", sortable: true },
      { key: "avg_fill_probability", label: "Avg fill probability", sortable: true },
      { key: "avg_time_to_fill", label: "Avg time to fill", sortable: true }
    );
    return cols;
  }, [showManagerCol, showActions]);

  return (
    <Card>
      <Header>
        <HeaderLeft>
          <Title>All recruiters in the team</Title>
        </HeaderLeft>
      </Header>

      <HeaderControls>
        <Dropdown
          options={BANDWIDTH_OPTIONS}
          selected={bandwidth}
          idKey="id"
          valueKey="value"
          placeholder="Bandwidth"
          onChange={(opt) => setBandwidth(opt)}
          dropdownButtonStyle={{
            paddingLeft: "12px",
            paddingRight: "12px",
            paddingTop: "6px",
            paddingBottom: "6px",
            background: "white",
            borderRadius: "6px",
            outline: "1px #E2E8F0 solid",
            outlineOffset: "-1px",
            fontSize: "13px",
            fontWeight: "500",
            color: "#1A202C",
            minWidth: "140px",
          }}
        />
        <SearchBox>
          <Search size={14} color="#94A3B8" />
          <SearchInput
            placeholder="Search by recruiter name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </SearchBox>
      </HeaderControls>

      <TableScroll>
        {isPending ? (
          <WidgetLoader style={{ minHeight: 240 }} />
        ) : rows.length ? (
          <Table>
            <Thead>
              <Tr>
                {columns.map((col) => (
                  <Th
                    key={col.key}
                    onClick={col.sortable ? () => handleSort(col.key) : undefined}
                    $sortable={col.sortable}
                    $isActions={col.isActions}
                  >
                    <span>{col.label}</span>
                    {col.sortable && <SortChevrons />}
                  </Th>
                ))}
              </Tr>
            </Thead>
            <Tbody>
              {rows.map((r, idx) => {
                // Filter value for the CTAs — must be a real identifier the BE accepts
                // (recruiter id, or the email which the recruiterId filter also accepts, same as
                // the "+ Add filters" Recruiter option / Overview Hiring-Funnel). NEVER the
                // name+index fallback, which produced a bogus "Jessica Bertram-5" the BE can't match.
                const recruiterFilterValue = r.recruiter_id || r.recruiter_email || null;
                // React row key only — a synthetic name+index fallback is fine here.
                const rowKey = recruiterFilterValue || `${r.recruiter_name}-${idx}`;
                return (
                  <Tr key={rowKey}>
                    <Td>
                      <RecruiterCell>{r.recruiter_name ?? "—"}</RecruiterCell>
                    </Td>
                    {showActions && (
                      <Td>
                        <ActionsCell>
                          {showAllActions && (
                            <LightTooltip title="View AI insights" placement="top">
                              <InsightsChip
                                onClick={() => handleAction("insights", recruiterFilterValue)}
                              >
                                <MagicAiIcon width={12} height={16} />
                                <GradientText>Insights</GradientText>
                              </InsightsChip>
                            </LightTooltip>
                          )}
                          {(showAllActions || showLinkOnly) && (
                            <LightTooltip title="Open recruiter" placement="top">
                              <IconButton
                                onClick={() => handleAction("external-link", recruiterFilterValue)}
                              >
                                <ExternalLink size={16} strokeWidth={1.75} color="#303F9F" />
                              </IconButton>
                            </LightTooltip>
                          )}
                          {showAllActions &&
                            (() => {
                              const reallocationCount = Number(r.reallocation_recommendations) || 0;
                              const hasReallocations = reallocationCount > 0;
                              return (
                                <LightTooltip title="Reallocation recommendations" placement="top">
                                  <RepeatBadge
                                    $disabled={!hasReallocations}
                                    onClick={
                                      hasReallocations
                                        ? () => handleAction("reallocation", recruiterFilterValue)
                                        : undefined
                                    }
                                  >
                                    <Repeat
                                      size={14}
                                      strokeWidth={1.75}
                                      color={hasReallocations ? "#303F9F" : "#C5CAE9"}
                                    />
                                    <RepeatCount $disabled={!hasReallocations}>
                                      {reallocationCount}
                                    </RepeatCount>
                                  </RepeatBadge>
                                </LightTooltip>
                              );
                            })()}
                        </ActionsCell>
                      </Td>
                    )}
                    <Td>
                      <BandwidthBadge $status={capitalizeBandwidth(r.bandwidth)}>
                        <Typography variant="body2Medium" component="span">
                          {capitalizeBandwidth(r.bandwidth) || "—"}
                        </Typography>
                      </BandwidthBadge>
                    </Td>
                    {showManagerCol && <Td>{r.manager_name ?? "—"}</Td>}
                    <Td>{fmtInt(r.clients)}</Td>
                    <Td>{fmtInt(r.order_category_count)}</Td>
                    <Td>{fmtInt(r.active_orders)}</Td>
                    <Td>{fmtInt(r.risky_orders)}</Td>
                    <Td>{fmtPercent(r.avg_fill_probability)}</Td>
                    <Td>{fmtDays(r.avg_time_to_fill)}</Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>
        ) : (
          <EmptyState>No recruiters to show</EmptyState>
        )}
      </TableScroll>

      <PaginationBar>
        <PaginationLeft>
          <span>Items per page:</span>
          <PageSizeSelect value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
            {PAGE_SIZE_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </PageSizeSelect>
        </PaginationLeft>
        <PageInfo>
          {rangeStart}-{rangeEnd} of {totalCount}
        </PageInfo>
        <PageButton
          onClick={() => canPrev && setPage(page - 1)}
          disabled={!canPrev}
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </PageButton>
        <PageButton
          onClick={() => canNext && setPage(page + 1)}
          disabled={!canNext}
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </PageButton>
      </PaginationBar>
    </Card>
  );
};

export default AllRecruitersInTeamTable;
