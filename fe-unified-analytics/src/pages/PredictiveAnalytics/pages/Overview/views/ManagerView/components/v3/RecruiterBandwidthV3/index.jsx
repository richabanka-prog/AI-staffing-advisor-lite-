import React, { useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ExternalLink,
  Repeat,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpDown,
} from "lucide-react";
import { Typography } from "@mui/material";

import MagicAiIcon from "../../../../../../../components/MagicAiIcon";
import LightTooltip from "../../../../../../../components/LightTooltip";
import {
  buildOrdersTabUrl,
  buildWorkforcePlanningUrl,
  buildInsightsTabUrl,
  WFP_TABLE_TABS,
} from "../../../../../redirectHelpers";
import { SCROLL_TARGETS } from "../../../../../../Analytics/scrollTargets";
import {
  Card,
  Header,
  HeaderLeft,
  Title,
  Subtitle,
  AnalyticsLink,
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
  RiskyValue,
  PaginationBar,
  PaginationLeft,
  PageSizeSelect,
  PageInfo,
  PageButton,
  EmptyState,
} from "./styles";

const COLUMNS = [
  { key: "recruiter", label: "Recruiter", sortable: true, align: "left" },
  { key: "actions", label: "", sortable: false, align: "left", isActions: true },
  { key: "bandwidth", label: "Bandwidth", sortable: true, align: "left" },
  { key: "risky", label: "Risky Orders", sortable: true, align: "left" },
  { key: "active", label: "Active Orders", sortable: true, align: "left" },
  { key: "fillProb", label: "Avg fill probability", sortable: true, align: "left" },
  { key: "ttf", label: "Avg time to fill", sortable: true, align: "left" },
  { key: "hires", label: "Total hires", sortable: true, align: "left" },
];

const PAGE_SIZE_OPTIONS = [10, 20, 50];

// Column key → BE `sortBy` enum value (camelCase, per the agreed sort contract). Non-sortable
// columns omitted. The recruiter column sorts by name; recruiterEmail/reallocationRecommendations
// are valid BE enums too (no dedicated sortable column for them in this table today).
const SORT_BY_API_MAP = {
  recruiter: "recruiterName",
  bandwidth: "bandwidthStatus",
  risky: "riskyOrders",
  active: "activeOrders",
  fillProb: "avgFillProb",
  ttf: "avgTimeToFill",
  hires: "totalHires",
};
// Reverse lookup: BE enum → column key (to mark the active sorted column from filters).
const COL_KEY_BY_SORT_API = Object.fromEntries(
  Object.entries(SORT_BY_API_MAP).map(([colKey, apiKey]) => [apiKey, colKey])
);

const SortChevrons = () => <ArrowUpDown size={14} strokeWidth={1.75} color="#94A3B8" />;

const useBandwidthNavigation = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  return {
    handleRecruiterAnalytics: () => navigate(buildOrdersTabUrl({ baseSearchParams: searchParams })),
    handleAction: (action, recruiterId) => {
      if (action === "insights") {
        navigate(buildInsightsTabUrl({ baseSearchParams: searchParams, recruiterId }));
      } else if (action === "external-link") {
        // "Open recruiter" → Orders sub-tab, filtered to this recruiter page-wide, with the
        // orders breakdown table highlighted.
        navigate(
          buildOrdersTabUrl({
            baseSearchParams: searchParams,
            recruiterIdFilter: recruiterId,
            highlight: SCROLL_TARGETS.ORDERS_BREAKDOWN_TABLE,
          })
        );
      } else if (action === "reallocation") {
        // "Reallocation" → Workforce Planning with this recruiter applied + the
        // Reallocation table tab preselected and highlighted.
        navigate(
          buildWorkforcePlanningUrl({
            baseSearchParams: searchParams,
            recruiterIdFilter: recruiterId,
            tableTab: WFP_TABLE_TABS.REALLOCATION,
            highlight: SCROLL_TARGETS.WORKFORCE_RECRUITER_TABLE,
          })
        );
      }
    },
  };
};

// Backend ships bandwidth_status in lowercase ("overloaded"); chip color map is keyed by
// canonical capitalized form ("Overloaded") to mirror BandwidthChip in InsightsRecommendations.
const capitalizeBandwidth = (status) => {
  if (!status) return "";
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
};

const formatName = (recruiter) => {
  // Prefer recruiter_name; fall back to email-based formatting if name == email
  const name = recruiter.recruiter_name || "";
  if (name && !name.includes("@")) return name;
  const email = recruiter.recruiter_email || "";
  const local = email.split("@")[0];
  return local;
};

const RecruiterBandwidthV3 = ({ data, filters, onFilterChange }) => {
  const { handleRecruiterAnalytics, handleAction } = useBandwidthNavigation();
  const pageNumber = filters?.pageNumber || 1;
  const pageSize = filters?.pageSize || 10;

  // Server-side sort: the active column + direction come from filters. The apiBuilder maps
  // recruiterTableSortBy/SortOrder → the BE `sort_by`/`sort_orders` payload keys, and exposes
  // the current values back to the widget as sortBy/sortOrder via buildFilterProps.
  const sortKey = filters?.sortBy ? COL_KEY_BY_SORT_API[filters.sortBy] || null : null;
  const sortDir = filters?.sortOrder ? filters.sortOrder.toLowerCase() : null;

  const recruiters = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  // Server-side pagination — pageNumber/pageSize live in localFilters via onFilterChange.
  // Total count not yet returned by API; show range based on current page + returned rows.
  // When BE adds total, swap in the real value (look for `total` or `totalCount` on each row or in meta).
  const totalFromApi = recruiters[0]?.total_count ?? recruiters[0]?.["Total Count"] ?? null;
  const total = typeof totalFromApi === "number" ? totalFromApi : recruiters.length;
  const rangeStart = recruiters.length ? (pageNumber - 1) * pageSize + 1 : 0;
  const rangeEnd = (pageNumber - 1) * pageSize + recruiters.length;
  const maxPage = Math.max(1, Math.ceil(total / pageSize));
  // If BE returns a full page, allow next; otherwise we're on the last page.
  const canPrev = pageNumber > 1;
  const canNext = recruiters.length === pageSize && pageNumber < (maxPage || Infinity);

  const setPageNumber = (next) => {
    onFilterChange?.({ field: "recruiterTablePage", value: String(next) });
  };
  const setPageSize = (next) => {
    onFilterChange?.([
      { field: "recruiterTablePageSize", value: String(next) },
      { field: "recruiterTablePage", value: "1" },
    ]);
  };

  // 3-state server-side sort (asc → desc → none), mirroring AllRecruitersInTeamTable.
  // Writes the BE-keyed sortBy/sortOrder into localFilters and resets to page 1.
  const handleSort = (key) => {
    const apiKey = SORT_BY_API_MAP[key];
    if (!apiKey || !onFilterChange) return;

    // Next direction for this column: new column → asc; same column asc → desc; desc → cleared.
    const nextDir = sortKey === key ? (sortDir === "asc" ? "desc" : null) : "asc";

    onFilterChange([
      { field: "recruiterTableSortBy", value: nextDir ? apiKey : null },
      { field: "recruiterTableSortOrder", value: nextDir ? nextDir.toUpperCase() : null },
      { field: "recruiterTablePage", value: "1" },
    ]);
  };

  if (!recruiters.length) {
    return (
      <Card>
        <Header>
          <HeaderLeft>
            <Title>Recruiter bandwidth & performance</Title>
            <Subtitle>Individual performance, capacity, and fulfillment tracking</Subtitle>
          </HeaderLeft>
          <AnalyticsLink onClick={handleRecruiterAnalytics}>
            Recruiter analytics <ArrowRight size={14} strokeWidth={2} />
          </AnalyticsLink>
        </Header>
        <EmptyState>No data available</EmptyState>
      </Card>
    );
  }

  return (
    <Card>
      <Header>
        <HeaderLeft>
          <Title>Recruiter bandwidth & performance</Title>
          <Subtitle>Individual performance, capacity, and fulfillment tracking</Subtitle>
        </HeaderLeft>
        <AnalyticsLink onClick={handleRecruiterAnalytics}>
          Recruiter analytics <ArrowRight size={14} strokeWidth={2} />
        </AnalyticsLink>
      </Header>

      <TableScroll>
        <Table>
          <Thead>
            <Tr>
              {COLUMNS.map((col) => (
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
            {recruiters.map((r) => {
              const fillProb = ((r.avg_fill_prob || 0) * 100).toFixed(0);
              const ttf = Math.round(r.avg_time_to_fill || 0);
              const recruiterId = r.recruiter_id;
              return (
                <Tr key={recruiterId || r.recruiter_email}>
                  <Td>
                    <RecruiterCell>{formatName(r)}</RecruiterCell>
                  </Td>
                  <Td>
                    <ActionsCell>
                      <LightTooltip title="View AI insights" placement="top">
                        <InsightsChip onClick={() => handleAction("insights", recruiterId)}>
                          <MagicAiIcon width={12} height={16} />
                          <GradientText>Insights</GradientText>
                        </InsightsChip>
                      </LightTooltip>
                      <LightTooltip title="Open recruiter" placement="top">
                        <IconButton onClick={() => handleAction("external-link", recruiterId)}>
                          <ExternalLink size={16} strokeWidth={1.75} color="#303F9F" />
                        </IconButton>
                      </LightTooltip>
                      {(() => {
                        const reallocationCount = Number(r.reallocation_recommendations) || 0;
                        const hasReallocations = reallocationCount > 0;
                        return (
                          <LightTooltip
                            title={`Reallocate to ${reallocationCount} other recruiters`}
                            placement="top"
                          >
                            <RepeatBadge
                              $disabled={!hasReallocations}
                              onClick={
                                hasReallocations
                                  ? () => handleAction("reallocation", recruiterId)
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
                  <Td>
                    <BandwidthBadge $status={capitalizeBandwidth(r.bandwidth_status)}>
                      <Typography variant="body2Medium" component="span">
                        {capitalizeBandwidth(r.bandwidth_status) || "—"}
                      </Typography>
                    </BandwidthBadge>
                  </Td>
                  <Td>
                    <RiskyValue>{r.high_risk_orders ?? 0}</RiskyValue>
                  </Td>
                  <Td>{r.active_orders ?? 0}</Td>
                  <Td>{fillProb}%</Td>
                  <Td>{ttf}d</Td>
                  <Td>{r.total_hires ?? 0}</Td>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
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
          {rangeStart}-{rangeEnd} of {total}
        </PageInfo>
        <PageButton
          onClick={() => canPrev && setPageNumber(pageNumber - 1)}
          disabled={!canPrev}
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </PageButton>
        <PageButton
          onClick={() => canNext && setPageNumber(pageNumber + 1)}
          disabled={!canNext}
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </PageButton>
      </PaginationBar>
    </Card>
  );
};

export default RecruiterBandwidthV3;
