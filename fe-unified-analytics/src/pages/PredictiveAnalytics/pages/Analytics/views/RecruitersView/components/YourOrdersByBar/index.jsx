import { useEffect, useMemo, useState } from "react";

import Chart from "../../../../../../../../components/common/Chart";
import WidgetLoader from "../../../../../../../../components/common/WidgetLoader";
import { SectionCard, SectionHeader, SectionTitle } from "../../styles";

import { TitleRow, ChipGroup, Chip, ChartHolder, EmptyMsg } from "./styles";

const CHIPS = [
  { key: "client", label: "Clients" },
  { key: "category", label: "Categories" },
];

const buildOptions = ({ rows }) => {
  if (!rows?.length) return null;
  const sorted = [...rows]
    .map((r) => ({ name: r.order_by_value, y: parseFloat(r.order_count) || 0 }))
    .filter((r) => r.name)
    .sort((a, b) => b.y - a.y);

  return {
    // height: null lets the chart fill its (stretched) container height so the card
    // matches the sibling "Active recruiters comparison" widget. Falls back to the
    // content-based min via ChartHolder's min-height.
    chart: { type: "bar", height: null },
    credits: { enabled: false },
    title: { text: "" },
    legend: { enabled: false },
    xAxis: {
      categories: sorted.map((s) => s.name),
      lineColor: "#E2E8F0",
      // body1Regular: SF Pro Text, 400, 14px / 20px line-height, color #718096.
      labels: {
        style: {
          color: "#718096",
          fontFamily: "SF Pro Text",
          fontWeight: "400",
          fontSize: "14px",
          lineHeight: "20px",
        },
      },
    },
    yAxis: {
      min: 0,
      title: { text: "" },
      gridLineColor: "#F1F5F9",
      labels: { style: { color: "#94A3B8", fontSize: "11px" } },
    },
    tooltip: {
      useHTML: true,
      formatter: function () {
        return `<div style="font-family:SF Pro;font-size:12px;"><b>${this.x}</b><br/>Orders: ${this.y}</div>`;
      },
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        borderWidth: 0,
        pointPadding: 0.15,
        color: "#3F51B5",
      },
    },
    series: [{ name: "Orders", data: sorted.map((s) => s.y) }],
  };
};

const YourOrdersByBar = ({ data, isLoading = false, onFilterChange }) => {
  const [chip, setChip] = useState(CHIPS[0].key);
  const options = useMemo(() => buildOptions({ rows: data }), [data]);

  useEffect(() => {
    onFilterChange?.({ field: "ordersBy", value: chip });
  }, [chip, onFilterChange]);

  return (
    <SectionCard>
      <SectionHeader>
        <TitleRow>
          <SectionTitle>Your orders by</SectionTitle>
          <ChipGroup>
            {CHIPS.map((c) => (
              <Chip key={c.key} $active={chip === c.key} onClick={() => setChip(c.key)}>
                {c.label}
              </Chip>
            ))}
          </ChipGroup>
        </TitleRow>
      </SectionHeader>
      {isLoading ? (
        <ChartHolder>
          <WidgetLoader style={{ flex: 1, minHeight: 240 }} />
        </ChartHolder>
      ) : options ? (
        <ChartHolder>
          <Chart options={options} />
        </ChartHolder>
      ) : (
        <EmptyMsg>No data available</EmptyMsg>
      )}
    </SectionCard>
  );
};

export default YourOrdersByBar;
