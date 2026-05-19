import { useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Repeat, Search, Sparkles } from "lucide-react";

import Chart from "../../../../../../components/common/Chart";
import AddFiltersButton from "../../components/AddFiltersButton";
import { getFilterSections } from "../../components/AddFiltersButton/configs";
import {
  ViewWrapper,
  InfoBanner,
  Card,
  CardHeader,
  HeaderIconWrap,
  HeaderText,
  CardTitle,
  CardSubtitle,
  CardBody,
  Label,
  SliderRow,
  SliderWrap,
  SliderTrack,
  SliderEnds,
  NumberInput,
  ApplyButton,
  FunnelStagesRow,
  FunnelStageCol,
  FunnelStageLabel,
  FunnelStageValueRow,
  FunnelStageValue,
  FunnelStageDrop,
  FunnelChartHolder,
  Legend,
  LegendItem,
  LegendDot,
  TableHeaderRow,
  TableTitle,
  Pills,
  Pill,
  TableScroll,
  Table,
  Th,
  Td,
  Avatar,
  RecruiterCell,
  SuggestionCell,
  BandwidthChip,
  BandwidthChangeCell,
  Footer,
  PageBtn,
  SearchBox,
  SearchInput,
  Dropdown,
} from "./styles";

// MOCK — replace with API when ready
const MOCK_FUNNEL_STAGES = [
  { label: "Applicants", value: 2300, drop: null },
  { label: "Interview", value: 1500, drop: 23 },
  { label: "Submitted", value: 785, drop: 14 },
  { label: "Onboarding", value: 546, drop: 45 },
  { label: "Skill Assessment", value: 212, drop: 42 },
  { label: "Job Offered", value: 94, drop: 56 },
  { label: "Started", value: 87, drop: 67 },
];

const MOCK_REALLOCATIONS = [
  {
    id: 1,
    initials: "JS",
    recruiter_name: "John Smith",
    suggestion_initials: "SP",
    suggestion_name: "Smita Patel",
    order_title: "Summit_Cruiser_45_2026_pro...",
    order_meta: "Production • GIG054307",
    client: "Adecco",
    days_open: "65d",
    from_bandwidth: "overloaded",
    to_bandwidth: "optimal",
    reason: "You need to Balance work across team",
  },
  {
    id: 2,
    initials: "AM",
    recruiter_name: "Ava Mitchell",
    suggestion_initials: "SP",
    suggestion_name: "Smita Patel",
    order_title: "Summit Voyager 45_45_2026_pro...",
    order_meta: "Production • GIG054307",
    client: "Addeco",
    days_open: "65d",
    from_bandwidth: "overloaded",
    to_bandwidth: "stretched",
    reason: "Balance workload across",
  },
  {
    id: 3,
    initials: "LB",
    recruiter_name: "Liam Brooks",
    suggestion_initials: "SP",
    suggestion_name: "Smita Patel",
    order_title: "Summit Explorer 45_45_2026...",
    order_meta: "Production • GIG054307",
    client: "Addeco",
    days_open: "85d",
    from_bandwidth: "stretched",
    to_bandwidth: "optimal",
    reason: "All high risk orders",
  },
  {
    id: 4,
    initials: "EC",
    recruiter_name: "Ethan Carter",
    suggestion_initials: "SP",
    suggestion_name: "Smita Patel",
    order_title: "Summit Navigator 45_45_202...",
    order_meta: "Production • GIG054307",
    client: "Addeco",
    days_open: "65d",
    from_bandwidth: "underutilized",
    to_bandwidth: "optimal",
    reason: "You need to Balance work across team",
  },
  {
    id: 5,
    initials: "SR",
    recruiter_name: "Sophia Ramirez",
    suggestion_initials: "SP",
    suggestion_name: "Smita Patel",
    order_title: "Summit Adventurer 45_45_20...",
    order_meta: "Production • GIG054307",
    client: "Addeco",
    days_open: "65d",
    from_bandwidth: "overloaded",
    to_bandwidth: "optimal",
    reason: "You need to Balance work across team",
  },
];

const TABS = [
  { key: "reallocation", label: "Reallocation(45)" },
  { key: "redeployment", label: "Redeployment(12)" },
];

const RECRUITER_TYPE_OPTIONS = [
  { value: "active", label: "Active recruiter" },
  { value: "all", label: "All recruiters" },
];

const buildFunnelChart = () => {
  const stagesData = MOCK_FUNNEL_STAGES.map((s, i) => ({ y: s.value, name: s.label, x: i }));
  return {
    chart: {
      type: "areaspline",
      height: 220,
      spacing: [0, 0, 0, 0],
      margin: [0, 0, 0, 0],
      plotBorderWidth: 0,
      backgroundColor: "transparent",
    },
    title: { text: "" },
    credits: { enabled: false },
    legend: { enabled: false },
    tooltip: { enabled: false },
    xAxis: {
      labels: { enabled: false },
      plotLines: MOCK_FUNNEL_STAGES.slice(0, -1).map((_, i) => ({
        value: i + 1,
        color: "#CBD5E0",
        width: 1,
        zIndex: 15,
      })),
      lineWidth: 0,
      tickLength: 0,
      minPadding: 0,
      maxPadding: 0,
      gridLineWidth: 0,
    },
    yAxis: { visible: false, min: 0 },
    plotOptions: {
      areaspline: {
        marker: { enabled: false },
        lineWidth: 0,
        fillOpacity: 0.85,
      },
      series: { animation: false },
    },
    series: [
      {
        name: "Original",
        type: "areaspline",
        data: stagesData,
        color: "#525DC2",
      },
    ],
  };
};

const WorkforcePlanningView = ({ selectedPersonaType }) => {
  const [reduceTo, setReduceTo] = useState(28);
  const [activeTab, setActiveTab] = useState(TABS[0].key);
  const filterSections = useMemo(
    () => getFilterSections({ persona: selectedPersonaType, tab: "workforce-planning" }),
    [selectedPersonaType]
  );
  const [recruiterType, setRecruiterType] = useState(RECRUITER_TYPE_OPTIONS[0].value);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const chartOptions = useMemo(() => buildFunnelChart(), []);
  const showRecruiterTable = selectedPersonaType === "manager";

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return MOCK_REALLOCATIONS;
    return MOCK_REALLOCATIONS.filter(
      (r) =>
        r.recruiter_name.toLowerCase().includes(term) ||
        r.order_title.toLowerCase().includes(term) ||
        r.client.toLowerCase().includes(term)
    );
  }, [search]);

  const pageSize = 5;
  const totalCount = 30; // mock
  const rangeStart = filteredRows.length ? (page - 1) * pageSize + 1 : 0;
  const rangeEnd = Math.min(page * pageSize, totalCount);

  return (
    <ViewWrapper>
      {filterSections?.length ? (
        <div style={{ display: "flex", alignItems: "center" }}>
          <AddFiltersButton sections={filterSections} />
        </div>
      ) : null}
      <InfoBanner>Widget is not affected by date filters</InfoBanner>

      {/* What-if Simulation */}
      <Card>
        <CardHeader>
          <HeaderIconWrap>
            <Sparkles size={16} />
          </HeaderIconWrap>
          <HeaderText>
            <CardTitle>What-if Simulation</CardTitle>
            <CardSubtitle>
              Experiment with the time it takes to fill the bar to discover ways to enhance your
              hiring process.
            </CardSubtitle>
          </HeaderText>
        </CardHeader>
        <CardBody>
          <Label>Reduce time to fill to</Label>
          <SliderRow>
            <SliderWrap>
              <SliderTrack
                type="range"
                min="0"
                max="100"
                value={reduceTo}
                onChange={(e) => setReduceTo(Number(e.target.value))}
              />
              <SliderEnds>
                <span>0</span>
                <span>Current: {reduceTo}</span>
              </SliderEnds>
            </SliderWrap>
            <NumberInput>
              <input
                type="number"
                value={reduceTo}
                onChange={(e) => setReduceTo(Number(e.target.value) || 0)}
              />
              <span>D</span>
            </NumberInput>
          </SliderRow>
          <ApplyButton onClick={() => {}}>Apply change</ApplyButton>
        </CardBody>
      </Card>

      {/* Current Funnel State */}
      <Card>
        <CardHeader>
          <HeaderText>
            <CardTitle>Current Funnel State</CardTitle>
          </HeaderText>
        </CardHeader>
        <FunnelStagesRow $count={MOCK_FUNNEL_STAGES.length}>
          {MOCK_FUNNEL_STAGES.map((s) => (
            <FunnelStageCol key={s.label}>
              <FunnelStageLabel>{s.label}</FunnelStageLabel>
              <FunnelStageValueRow>
                <FunnelStageValue>{s.value.toLocaleString()}</FunnelStageValue>
                {s.drop !== null && <FunnelStageDrop>↓{s.drop}%</FunnelStageDrop>}
              </FunnelStageValueRow>
            </FunnelStageCol>
          ))}
        </FunnelStagesRow>
        <FunnelChartHolder>
          <Chart options={chartOptions} />
        </FunnelChartHolder>
        <Legend>
          <LegendItem>
            <LegendDot $color="#525DC2" /> Original
          </LegendItem>
        </Legend>
      </Card>

      {/* Recruiter orders table (manager persona only) */}
      {showRecruiterTable && (
        <Card>
          <TableHeaderRow>
            <TableTitle>Recruiter orders</TableTitle>
            <Pills>
              {TABS.map((t) => (
                <Pill key={t.key} $active={activeTab === t.key} onClick={() => setActiveTab(t.key)}>
                  {t.label}
                </Pill>
              ))}
            </Pills>
          </TableHeaderRow>

          <TableHeaderRow>
            <Dropdown value={recruiterType} onChange={(e) => setRecruiterType(e.target.value)}>
              {RECRUITER_TYPE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Dropdown>
            <SearchBox>
              <Search size={14} color="#94A3B8" />
              <SearchInput
                placeholder="Search by recruiter name, order, order ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </SearchBox>
          </TableHeaderRow>

          <TableScroll>
            <Table>
              <thead>
                <tr>
                  <Th>Assigned recruiter</Th>
                  <Th>Reallocation suggestion</Th>
                  <Th>Order</Th>
                  <Th>Client</Th>
                  <Th>Days Open</Th>
                  <Th>Bandwidth change</Th>
                  <Th>Reason</Th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((r) => (
                  <tr key={r.id}>
                    <Td>
                      <RecruiterCell>
                        <Avatar>{r.initials}</Avatar>
                        {r.recruiter_name}
                      </RecruiterCell>
                    </Td>
                    <Td>
                      <SuggestionCell>
                        <Repeat size={14} strokeWidth={1.75} />
                        <Avatar>{r.suggestion_initials}</Avatar>
                        {r.suggestion_name}
                      </SuggestionCell>
                    </Td>
                    <Td>
                      <div style={{ fontWeight: 500, color: "#303F9F" }}>{r.order_title}</div>
                      <div style={{ fontSize: 11, color: "#94A3B8" }}>{r.order_meta}</div>
                    </Td>
                    <Td>{r.client}</Td>
                    <Td>{r.days_open}</Td>
                    <Td>
                      <BandwidthChangeCell>
                        <BandwidthChip $status={r.from_bandwidth}>{r.from_bandwidth}</BandwidthChip>
                        <ArrowRight size={12} color="#94A3B8" />
                        <BandwidthChip $status={r.to_bandwidth}>{r.to_bandwidth}</BandwidthChip>
                      </BandwidthChangeCell>
                    </Td>
                    <Td>{r.reason}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </TableScroll>

          <Footer>
            <span>Items per page:</span>
            <Dropdown value={pageSize} disabled>
              <option value={5}>5</option>
            </Dropdown>
            <span>
              {rangeStart}-{rangeEnd} of {totalCount}
            </span>
            <PageBtn disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
              <ChevronLeft size={14} />
            </PageBtn>
            <PageBtn onClick={() => setPage((p) => p + 1)}>
              <ChevronRight size={14} />
            </PageBtn>
          </Footer>
        </Card>
      )}
    </ViewWrapper>
  );
};

export default WorkforcePlanningView;
