import { useState, useMemo, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { buildOrdersTabUrl } from "../../../../pages/PredictiveAnalytics/pages/Overview/redirectHelpers";

import { Typography } from "@mui/material";

import {
  JobHealthDistributionContainer,
  Header,
  TitleContainer,
  HeaderRight,
  AnalyticsLink,
  Body,
  ChartContainer,
  Footer,
  LegendSwatches,
  LegendSwatch,
} from "./styles";

import Chart from "../../../../components/common/Chart";
import Dropdown from "../../../../components/common/Dropdown";
import Title from "../../../../components/common/Title";

import { constructChart } from "./helpers";
import SearchBox from "../../../../components/common/SearchBox";
import {
  RISK_LABEL_MAP,
  FILL_PROBABILITY_LABEL_MAP,
} from "../../../../pages/PredictiveAnalytics/constants";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

// 5-step indigo scale (light → dark) for the discrete risk legend swatches.
const LEGEND_COLORS = ["#E8EAF6", "#C5CAE9", "#9FA8DA", "#7986CB", "#5C6BC0"];

// Helper function to get proper label from either risk or probability maps
const getLabel = (value) => {
  if (!value) return value;

  let label = value;

  // Check RISK_LABEL_MAP first
  if (RISK_LABEL_MAP[value]) {
    label = RISK_LABEL_MAP[value].label;
  }
  // Check FILL_PROBABILITY_LABEL_MAP
  else if (FILL_PROBABILITY_LABEL_MAP[value]) {
    label = FILL_PROBABILITY_LABEL_MAP[value].label;
  }

  // Format: capitalize first letter of last two words
  const words = label.split(" ");
  if (words.length >= 2) {
    const lastTwoWords = words.slice(-2);
    const otherWords = words.slice(0, -2);

    const formattedLastTwo = lastTwoWords.map(
      (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    );

    return [...otherWords, ...formattedLastTwo].join(" ");
  } else {
    // If only one word, just capitalize first letter
    return label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();
  }
};

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const JobHealthDistribution = ({ data, config, filters, onFilterChange, onGlobalFilterChange }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedDimension, setSelectedDimension] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [searchText, setSearchText] = useState("");

  const handleOrderAnalyticsClick = () => {
    navigate(buildOrdersTabUrl({ baseSearchParams: searchParams }));
  };

  // Segment-click handler: instead of writing to the global store, redirect to
  // Orders tab with the dimension entity as a global filter and the risk label
  // as a local filter.
  // `payload` is an object like { [dimensionField]: entity, [metricField]: riskKey }.
  // dimensionField is one of "client" / "jobCategory" / "costCenter" / "region".
  // metricField is "riskGroupLabel" / "fillProbabilityLabel".
  const handleSegmentRedirect = (payload) => {
    if (!payload || typeof payload !== "object") return;
    const args = {};
    if (payload.client) args.client = payload.client;
    if (payload.jobCategory) args.jobCategory = payload.jobCategory;
    if (payload.costCenter) args.costCenter = payload.costCenter;
    if (payload.riskGroupLabel) args.riskLabel = payload.riskGroupLabel;
    navigate(buildOrdersTabUrl({ baseSearchParams: searchParams, ...args }));
  };

  const chartOptions = useMemo(() => {
    if (!data?.length || !config || !selectedDimension || !selectedMetric) return null;
    return constructChart({
      data,
      config,
      dimension: selectedDimension,
      metric: selectedMetric,
      search: searchText,
      onFilterChange: handleSegmentRedirect,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, config, selectedDimension, selectedMetric, searchText]);

  const handleFilterChange = ({ option, type }) => {
    if (type === "dimension") {
      onFilterChange({
        field: config.dimensionUpdateKey,
        value: option.key,
      });
    } else if (type === "metric") {
      onFilterChange({
        field: config.metricUpdateKey,
        value: option.key,
      });
    }
  };

  useEffect(() => {
    if (!!filters?.dimension) {
      if (config?.dimensionOptions?.length) {
        const option = config?.dimensionOptions?.find((o) => o.key === filters?.dimension);
        setSelectedDimension(option || null);
      }
    }
    if (!!filters?.metric) {
      if (config?.metricOptions?.length) {
        const option = config?.metricOptions?.find((o) => o.key === filters?.metric);
        setSelectedMetric(option || null);
      }
    }
  }, [JSON.stringify(config), JSON.stringify(filters)]);

  return (
    <JobHealthDistributionContainer isEmpty={!chartOptions || !data?.length}>
      <Header>
        <TitleContainer>
          <Title text={config?.title || ""} />
          {!!config?.dimensionOptions?.length && (
            <Dropdown
              idKey="display"
              valueKey="display"
              options={config?.dimensionOptions || []}
              selected={selectedDimension}
              onChange={(option) => handleFilterChange({ option, type: "dimension" })}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              style={{ zIndex: 3 }}
            />
          )}
          {!!config?.metricOptions?.length && (
            <Dropdown
              idKey="display"
              valueKey="display"
              options={config?.metricOptions || []}
              selected={selectedMetric}
              onChange={(option) => handleFilterChange({ option, type: "metric" })}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              style={{ zIndex: 3 }}
            />
          )}
        </TitleContainer>
        <SearchBox
          placeholder={
            selectedDimension?.placeholder ||
            `Search ${selectedDimension?.display.toLocaleLowerCase()}s`
          }
          value={searchText}
          autoFocus={false}
          onChange={setSearchText}
        />
        <HeaderRight>
          <AnalyticsLink onClick={handleOrderAnalyticsClick}>
            Order analytics <ArrowRight size={14} strokeWidth={2} />
          </AnalyticsLink>
        </HeaderRight>
      </Header>
      <Body>
        {!!chartOptions && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )}
        {(!chartOptions || !data?.length) && <EmptyStateWithSVG />}
        {!!chartOptions && (
          <Footer>
            <Typography variant="body2Regular" color="text.darker">
              {`${getLabel(selectedMetric.order.at(-1))} to ${getLabel(selectedMetric.order.at(0))}`}
            </Typography>
            <LegendSwatches>
              {[...LEGEND_COLORS].reverse().map((c) => (
                <LegendSwatch key={c} $color={c} />
              ))}
            </LegendSwatches>
          </Footer>
        )}
      </Body>
    </JobHealthDistributionContainer>
  );
};

export default JobHealthDistribution;
