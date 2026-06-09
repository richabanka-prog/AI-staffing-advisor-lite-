import React, { useState, useMemo, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  buildRecruitersTabUrl,
  buildOrdersTabUrl,
} from "../../../../pages/PredictiveAnalytics/pages/Overview/redirectHelpers";
import { SCROLL_TARGETS } from "../../../../pages/PredictiveAnalytics/pages/Analytics/scrollTargets";

import {
  RecruiterCapacityContainer,
  HeaderSection,
  HeaderRow,
  HeaderLeft,
  HeaderTitle,
  HeaderRight,
  TableContainer,
  Table,
  TableHeader,
  TableHeaderText,
  TableHeaderWithIcons,
  TableHeaderWithIconsRight,
  HeaderIconContainer,
  SortButton,
  SortIcon,
  TableRow,
  TableCell,
  TableCellRight,
  UtilizationColumn,
  UtilizationCell,
  UtilizationPercentage,
  OrdersColumn,
  RecruitersColumn,
  BandwidthColumn,
  Badge,
  BadgeText,
  AnalyticsLink,
  ActionsColumn,
  ActionsCell,
  ActionsHeader,
  ExternalLinkButton,
} from "./styles";

import Dropdown from "../../../../components/common/Dropdown";
import Icon from "../../../../components/common/Icon";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";
import LightTooltip from "../../../../pages/PredictiveAnalytics/components/LightTooltip";

// Map RecruiterCapacity groupBy ids → keys on buildRecruitersTabUrl args.
// All dimensions carry their chosen value into the Recruiters sub-tab so the
// redirect lands pre-filtered by whatever metric the row was grouped under.
const GROUP_BY_FILTER_KEY = {
  client: "client",
  team: "team",
  costCenter: "costCenter",
  jobCategory: "jobCategory",
  jobType: "jobType",
  region: "region",
  branch: "branch",
};

// Helper function to parse API data
const parseApiData = (apiData, groupByKey) => {
  if (!apiData?.length) return [];
  if (!groupByKey) return [];

  // Map groupBy filter values to API field names
  const fieldMapping = {
    client: "Client",
    team: "Team",
    cost_center: "Cost Center",
    job_category: "Job Category",
    job_type: "Job Type",
    region: "Region",
    branch: "Branch",
  };

  const apiFieldName = fieldMapping[groupByKey];
  if (!apiFieldName) return [];

  // Transform API data to widget format
  const result = apiData.map((item) => {
    const groupByValue = item[apiFieldName];

    // Map widget field names based on groupBy
    const widgetFieldName =
      groupByKey === "region"
        ? "region"
        : groupByKey === "branch"
          ? "branch"
          : groupByKey === "client"
            ? "client"
            : groupByKey === "team"
              ? "team"
              : groupByKey === "cost_center"
                ? "costCenter"
                : groupByKey === "job_category"
                  ? "jobCategory"
                  : groupByKey === "job_type"
                    ? "jobType"
                    : "groupByValue";

    return {
      // Use a common key for groupBy value
      groupByValue: groupByValue || "N/A",
      // Store with widget field name for display
      [widgetFieldName]: groupByValue || "N/A",
      utilization: item["Utilization"] || 0,
      orders: item["Orders"] || 0,
      bandwidth: item["Utilization Status"] || "Under-utilized",
      recruiters: item["Recruiters"] || 0,
      avgOrdersPerRecruiter: item["Avg Orders per Recruiter"] || null,
    };
  });
  return result;
};

const GROUP_BY_OPTIONS = [
  { id: "client", value: "Client", filterValue: "client" },
  { id: "team", value: "Team", filterValue: "team" },
  { id: "costCenter", value: "Cost Center", filterValue: "cost_center" },
  { id: "jobCategory", value: "Order Category", filterValue: "job_category" },
  { id: "jobType", value: "Order Type", filterValue: "job_type" },
  { id: "region", value: "Region", filterValue: "region" },
  { id: "branch", value: "Branch", filterValue: "branch" },
];

const SORT_BY_OPTIONS = [
  { id: "utilization", value: "Utilization" },
  { id: "orders", value: "Orders" },
  { id: "recruiters", value: "No. of Recruiters" },
  { id: "bandwidth", value: "Bandwidth" },
];

const getUtilizationColor = (utilization) => {
  if (utilization >= 100) return "#D32F2F"; // Red for Overloaded
  return "#3D4759"; // Green for Optimal
};

const RecruiterCapacityWidget = ({ data, config, filters, onFilterChange }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleRecruiterAnalyticsClick = () => {
    navigate(buildRecruitersTabUrl({ baseSearchParams: searchParams }));
  };

  // Per-row "Order analytics" CTA → Orders sub-tab, pre-filtered by the row's grouped dimension
  // (e.g. when grouped by Client, applies the client "+ Add filters" value), with the orders
  // breakdown table highlighted. Only dimensions the Orders sub-tab supports as filters are
  // carried (client/costCenter/region/jobCategory); others just open Orders unfiltered.
  const ORDERS_SUPPORTED_FILTER_KEYS = ["client", "costCenter", "region", "jobCategory"];
  const handleRowExternalLinkClick = (row, currentGroupById) => {
    const filterKey = GROUP_BY_FILTER_KEY[currentGroupById];
    const filterArgs =
      filterKey && ORDERS_SUPPORTED_FILTER_KEYS.includes(filterKey)
        ? { [filterKey]: row?.groupByValue }
        : {};
    navigate(
      buildOrdersTabUrl({
        baseSearchParams: searchParams,
        ...filterArgs,
        highlight: SCROLL_TARGETS.ORDERS_BREAKDOWN_TABLE,
      })
    );
  };

  // Initialize groupBy from filters or default to "client"
  const getInitialGroupBy = () => {
    if (filters?.recruiterCapacityParam) {
      // Check for camelCase values (costCenter, jobCategory, jobType) first
      const optionById = GROUP_BY_OPTIONS.find((opt) => opt.id === filters.recruiterCapacityParam);
      if (optionById) return optionById;
      // Fallback to filterValue for client, region, branch
      const optionByFilterValue = GROUP_BY_OPTIONS.find(
        (opt) => opt.filterValue === filters.recruiterCapacityParam
      );
      if (optionByFilterValue) return optionByFilterValue;
    }
    return GROUP_BY_OPTIONS.find((opt) => opt.id === "client") || GROUP_BY_OPTIONS[0];
  };

  const [groupBy, setGroupBy] = useState(getInitialGroupBy);
  const [sortBy, setSortBy] = useState(
    SORT_BY_OPTIONS.find((opt) => opt.id === "orders") || SORT_BY_OPTIONS[1]
  );
  const [sortDirection, setSortDirection] = useState({
    utilization: null,
    orders: "desc",
    recruiters: null,
    bandwidth: null,
  });

  // Update filter when groupBy changes
  const handleGroupByChange = (option) => {
    setGroupBy(option);
    if (onFilterChange) {
      // Use camelCase (option.id) for costCenter, jobCategory, jobType
      // Use filterValue for client, region, branch
      const value =
        option.id === "costCenter" || option.id === "jobCategory" || option.id === "jobType"
          ? option.id
          : option.filterValue;
      onFilterChange({ field: "recruiterCapacityParam", value });
    }
  };

  // Initialize filter on mount if not set
  useEffect(() => {
    if (!filters?.recruiterCapacityParam && onFilterChange) {
      // Use camelCase (groupBy.id) for costCenter, jobCategory, jobType
      // Use filterValue for client, region, branch
      const value =
        groupBy.id === "costCenter" || groupBy.id === "jobCategory" || groupBy.id === "jobType"
          ? groupBy.id
          : groupBy.filterValue;
      onFilterChange({ field: "recruiterCapacityParam", value });
    }
  }, []);

  // Update sort direction when sortBy changes from dropdown
  const handleSortByChange = (option) => {
    setSortBy(option);
    // If no direction set for this column, default to desc
    if (!sortDirection[option.id]) {
      setSortDirection((prev) => ({ ...prev, [option.id]: "desc" }));
    }
  };

  // Initialize sort direction for current sortBy if not set
  useEffect(() => {
    if (sortBy?.id && !sortDirection[sortBy.id]) {
      setSortDirection((prev) => ({ ...prev, [sortBy.id]: "desc" }));
    }
  }, [sortBy?.id]);

  // Parse and transform API data
  const parsedData = useMemo(() => {
    if (!data?.length) return [];
    const currentGroupBy = groupBy?.filterValue || "client";
    return parseApiData(data, currentGroupBy);
  }, [data, groupBy?.filterValue]);

  // Sort data based on sortBy selection
  const tableData = useMemo(() => {
    if (!parsedData?.length) return [];

    const direction = sortDirection[sortBy.id] || "desc";
    const sorted = [...parsedData].sort((a, b) => {
      let result = 0;
      switch (sortBy.id) {
        case "utilization":
          result = (b.utilization || 0) - (a.utilization || 0);
          break;
        case "orders":
          result = (b.orders || 0) - (a.orders || 0);
          break;
        case "recruiters":
          result = (b.recruiters || 0) - (a.recruiters || 0);
          break;
        case "bandwidth":
          const bandwidthOrder = {
            Overloaded: 4,
            "Over-utilized": 4,
            Stretched: 3,
            Underutilized: 2,
            "Under-utilized": 2,
            Underlined: 2,
            Optimal: 1,
          };
          result = (bandwidthOrder[b.bandwidth] || 0) - (bandwidthOrder[a.bandwidth] || 0);
          break;
        default:
          return 0;
      }
      return direction === "asc" ? -result : result;
    });
    return sorted;
  }, [parsedData, sortBy, sortDirection]);

  const getGroupByKey = () => {
    // Return the key that matches the groupBy filter value
    return groupBy.filterValue === "region"
      ? "region"
      : groupBy.filterValue === "branch"
        ? "branch"
        : groupBy.filterValue === "client"
          ? "client"
          : groupBy.filterValue === "team"
            ? "team"
            : groupBy.filterValue === "cost_center"
              ? "costCenter"
              : groupBy.filterValue === "job_category"
                ? "jobCategory"
                : groupBy.filterValue === "job_type"
                  ? "jobType"
                  : "groupByValue";
  };

  const getGroupByLabel = () => {
    if (groupBy.filterValue === "team") {
      return "Manager";
    }
    return groupBy.value;
  };

  const handleColumnSort = (columnId) => {
    // Update sortBy to match the clicked column
    const selectedOption = SORT_BY_OPTIONS.find((opt) => opt.id === columnId);
    if (selectedOption) {
      setSortBy(selectedOption);
    }

    // Toggle sort direction
    const currentDirection = sortDirection[columnId];
    const newDirection =
      currentDirection === "asc" ? "desc" : currentDirection === "desc" ? "asc" : "desc";
    setSortDirection({ ...sortDirection, [columnId]: newDirection });
  };

  return (
    <RecruiterCapacityContainer>
      <HeaderSection>
        <HeaderRow>
          <HeaderLeft>
            <HeaderTitle>Recruiter Capacity By</HeaderTitle>
            <Dropdown
              idKey="id"
              valueKey="value"
              options={GROUP_BY_OPTIONS}
              selected={groupBy}
              onChange={handleGroupByChange}
              dropdownButtonStyle={{
                paddingLeft: "16px",
                paddingRight: "16px",
                paddingTop: "8px",
                paddingBottom: "8px",
                background: "white",
                borderRadius: "4px",
                outline: "1px #E2E8F0 solid",
                outlineOffset: "-1px",
                fontSize: "14px",
                fontWeight: "500",
              }}
            />
          </HeaderLeft>
          <HeaderRight>
            <AnalyticsLink onClick={handleRecruiterAnalyticsClick}>
              Recruiter analytics <ArrowRight size={14} strokeWidth={2} />
            </AnalyticsLink>
          </HeaderRight>
        </HeaderRow>
        <div
          style={{
            fontSize: "12px",
            fontWeight: "400",
            color: "#718096",
            marginBottom: "8px",
          }}
        >
          Measures workload efficiency relative to optimal capacity, weighted by portfolio risk and
          candidate pipeline depth.
        </div>
      </HeaderSection>
      {tableData?.length > 0 ? (
        <TableContainer>
          <Table>
            <TableHeader>
              <TableHeaderText>{getGroupByLabel()}</TableHeaderText>
            </TableHeader>
            {tableData.map((row, index) => {
              const cellValue = row[getGroupByKey()] || row.groupByValue;
              return (
                <TableRow key={`${row.groupByValue}-${index}`}>
                  <TableCell title={cellValue}>{cellValue}</TableCell>
                </TableRow>
              );
            })}
          </Table>
          <UtilizationColumn>
            <TableHeaderWithIcons>
              <TableHeaderText>Utilization</TableHeaderText>
              <HeaderIconContainer>
                <SortButton onClick={() => handleColumnSort("utilization")}>
                  <SortIcon
                    isAsc={sortBy.id === "utilization" && sortDirection.utilization === "asc"}
                    isActive={sortBy.id === "utilization"}
                  >
                    <Icon name="arrow-down-solid" />
                  </SortIcon>
                </SortButton>
              </HeaderIconContainer>
            </TableHeaderWithIcons>
            {tableData.map((row, index) => {
              const utilization = row.utilization || 0;
              const roundedUtilization = parseFloat(utilization.toFixed(1));
              const color = getUtilizationColor(utilization);
              const width = `${utilization}%`;
              return (
                <UtilizationCell key={`utilization-${row.groupByValue}-${index}`}>
                  {/* <ProgressBarWrapper>
                    <ProgressBarFill color={color} width={width} />
                  </ProgressBarWrapper> */}
                  <UtilizationPercentage color={color}>{roundedUtilization}%</UtilizationPercentage>
                </UtilizationCell>
              );
            })}
          </UtilizationColumn>
          <OrdersColumn>
            <TableHeaderWithIconsRight>
              <TableHeaderText>Orders</TableHeaderText>
              <HeaderIconContainer>
                <SortButton onClick={() => handleColumnSort("orders")}>
                  <SortIcon
                    isAsc={sortBy.id === "orders" && sortDirection.orders === "asc"}
                    isActive={sortBy.id === "orders"}
                  >
                    <Icon name="arrow-down-solid" />
                  </SortIcon>
                </SortButton>
              </HeaderIconContainer>
            </TableHeaderWithIconsRight>
            {tableData.map((row, index) => (
              <TableRow key={`orders-${row.groupByValue}-${index}`}>
                <TableCellRight>{row.orders || 0}</TableCellRight>
              </TableRow>
            ))}
          </OrdersColumn>
          <RecruitersColumn>
            <TableHeaderWithIconsRight>
              <TableHeaderText>No. of Recruiters</TableHeaderText>
              <HeaderIconContainer>
                <SortButton onClick={() => handleColumnSort("recruiters")}>
                  <SortIcon
                    isAsc={sortBy.id === "recruiters" && sortDirection.recruiters === "asc"}
                    isActive={sortBy.id === "recruiters"}
                  >
                    <Icon name="arrow-down-solid" />
                  </SortIcon>
                </SortButton>
              </HeaderIconContainer>
            </TableHeaderWithIconsRight>
            {tableData.map((row, index) => (
              <TableRow key={`recruiters-${row.groupByValue}-${index}`}>
                <TableCellRight>{row.recruiters || 0}</TableCellRight>
              </TableRow>
            ))}
          </RecruitersColumn>
          <BandwidthColumn>
            <TableHeaderWithIcons>
              <TableHeaderText>Bandwidth</TableHeaderText>
              <HeaderIconContainer>
                <SortButton onClick={() => handleColumnSort("bandwidth")}>
                  <SortIcon
                    isAsc={sortBy.id === "bandwidth" && sortDirection.bandwidth === "asc"}
                    isActive={sortBy.id === "bandwidth"}
                  >
                    <Icon name="arrow-down-solid" />
                  </SortIcon>
                </SortButton>
              </HeaderIconContainer>
            </TableHeaderWithIcons>
            {tableData.map((row, index) => (
              <TableRow key={`bandwidth-${row.groupByValue}-${index}`}>
                <Badge type={row.bandwidth}>
                  <BadgeText type={row.bandwidth}>
                    {row.bandwidth.charAt(0).toUpperCase() + row.bandwidth.slice(1).toLowerCase() ||
                      "N/A"}
                  </BadgeText>
                </Badge>
              </TableRow>
            ))}
          </BandwidthColumn>
          <ActionsColumn>
            <ActionsHeader />
            {tableData.map((row, index) => (
              <ActionsCell key={`actions-${row.groupByValue}-${index}`}>
                <LightTooltip title="Order analytics" placement="top" arrow>
                  <ExternalLinkButton
                    onClick={() => handleRowExternalLinkClick(row, groupBy?.id)}
                    aria-label="Order analytics"
                  >
                    <ExternalLink size={16} strokeWidth={1.75} color="#303F9F" />
                  </ExternalLinkButton>
                </LightTooltip>
              </ActionsCell>
            ))}
          </ActionsColumn>
        </TableContainer>
      ) : (
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "400px",
            width: "100%",
          }}
        >
          <EmptyStateWithSVG />
        </div>
      )}
    </RecruiterCapacityContainer>
  );
};

export default RecruiterCapacityWidget;
