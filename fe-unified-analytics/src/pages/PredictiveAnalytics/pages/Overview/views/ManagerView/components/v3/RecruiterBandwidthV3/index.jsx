import React, { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ExternalLink,
  Repeat,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpDown,
} from "lucide-react";
import { Tooltip, tooltipClasses, Typography } from "@mui/material";
import { styled as muiStyled } from "@mui/material/styles";

import MagicAiIcon from "../../../../../../../components/MagicAiIcon";
import {
  buildOrdersTabUrl,
  buildRecruitersTabUrl,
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
  { key: "bandwidth", label: "Bandwidth", sortable: false, align: "left" },
  { key: "risky", label: "Risky Orders", sortable: true, align: "left" },
  { key: "active", label: "Active Orders", sortable: true, align: "left" },
  { key: "fillProb", label: "Avg fill probability", sortable: true, align: "left" },
  { key: "ttf", label: "Avg time to fill", sortable: true, align: "left" },
  { key: "hires", label: "Total hires", sortable: true, align: "left" },
];

const PAGE_SIZE_OPTIONS = [10, 20, 50];

const SortChevrons = () => <ArrowUpDown size={14} strokeWidth={1.75} color="#94A3B8" />;

const InsightsTooltip = muiStyled(({ className, ...props }) => (
  <Tooltip {...props} arrow classes={{ popper: className }} placement="top" />
))(() => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#ffffff",
    color: "#1a202c",
    border: "1px solid #e2e8f0",
    borderRadius: "6px",
    fontSize: "11px",
    padding: "6px 10px",
    fontFamily: '"San Francisco", sans-serif',
    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: "#ffffff",
    "&::before": {
      border: "1px solid #e2e8f0",
    },
  },
}));

const useBandwidthNavigation = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  return {
    handleRecruiterAnalytics: () => navigate(buildOrdersTabUrl({ baseSearchParams: searchParams })),
    handleAction: (action, recruiterId) => {
      if (action === "insights") {
        navigate(buildInsightsTabUrl({ baseSearchParams: searchParams, recruiterId }));
      } else if (action === "external-link") {
        // "Open recruiter" → Recruiters sub-tab, filtered to this recruiter, with the
        // "All recruiters in team" table highlighted.
        navigate(
          buildRecruitersTabUrl({
            baseSearchParams: searchParams,
            recruiterIdFilter: recruiterId,
            highlight: SCROLL_TARGETS.ALL_RECRUITERS_TABLE,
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
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("desc");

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

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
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
              const isRisky = r.active_orders > 0 && r.high_risk_orders / r.active_orders >= 0.5;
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
                      <InsightsTooltip title="View AI insights">
                        <InsightsChip onClick={() => handleAction("insights", recruiterId)}>
                          <MagicAiIcon width={12} height={16} />
                          <GradientText>Insights</GradientText>
                        </InsightsChip>
                      </InsightsTooltip>
                      <InsightsTooltip title="Open recruiter">
                        <IconButton onClick={() => handleAction("external-link", recruiterId)}>
                          <ExternalLink size={16} strokeWidth={1.75} color="#303F9F" />
                        </IconButton>
                      </InsightsTooltip>
                      <InsightsTooltip title="Reallocation recommendations">
                        <RepeatBadge onClick={() => handleAction("reallocation", recruiterId)}>
                          <Repeat size={14} strokeWidth={1.75} color="#303F9F" />
                          <RepeatCount>{r.reallocation_recommendations ?? 0}</RepeatCount>
                        </RepeatBadge>
                      </InsightsTooltip>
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
                    <RiskyValue $risky={isRisky}>{r.high_risk_orders ?? 0}</RiskyValue>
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
