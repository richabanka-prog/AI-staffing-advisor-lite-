import React, { useEffect, useState } from "react";

import {
  ColumnSelectionContainer,
  Header,
  HeaderRow,
  Title,
  SubHeader,
  Footer,
  Body,
} from "./styles";

import Icon from "../common/Icon";
import Button from "../common/Button";
import MultiselectList from "../common/MultiselectList";
import Tooltip from "../common/Tooltip";
import Mixpanel from "../../services/MixPanel";
import Reorder from "./Reorder";

import { COLUMN_ORDER, MAX_FREEZE_LENGTH } from "../../pages/Reports/helpers";

const MAX_COLUMNS = 50;

function normalizeOrder(order) {
  if (!order?.length) return order;
  const [section0, section1] = order;
  const opts0 = section0?.options || [];
  const opts1 = section1?.options || [];
  const frozen = opts0.filter((o) => o.isFrozen);
  const nonFrozen0 = opts0.filter((o) => !o.isFrozen);
  const slotsAfterFrozen = Math.max(0, MAX_FREEZE_LENGTH - frozen.length);
  const pinned = [...frozen, ...nonFrozen0.slice(0, slotsAfterFrozen)];
  const scrollable = [...nonFrozen0.slice(slotsAfterFrozen), ...opts1];
  return [
    { title: section0?.title ?? COLUMN_ORDER[0].title, options: pinned },
    { title: section1?.title ?? COLUMN_ORDER[1].title, options: scrollable },
  ];
}

const ColumnSelection = ({
  dimensions,
  metrics,
  selections,
  onSubmit,
  onClose,
  onChange,
}) => {
  const [selectedDimensions, setSelectedDimensions] = useState([]);
  const [selectedMetrics, setSelectedMetrics] = useState([]);
  const [columnOrder, setColumnOrder] = useState([]);

  const handleSubmit = () => {
    onSubmit({
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order: columnOrder,
    });
    Mixpanel.trackEvent("Columns Selected", {
      Dimensions: selectedDimensions.map((dimension) => ({
        [dimension.title]: dimension.options.map((option) => option.name),
      })),
      Metrics: selectedMetrics.map((metric) => ({
        [metric.title]: metric.options.map((option) => option.name),
      })),
    });
  };

  const groupsWithFrozenOptionsOnly = (groups) =>
    (groups || [])
      .map((group) => ({
        ...group,
        options: (group.options || []).filter((opt) => opt.isFrozen),
      }))
      .filter((group) => group.options.length > 0);

  const handleReset = () => {
    const frozenDimensionGroups = groupsWithFrozenOptionsOnly(selectedDimensions);
    const frozenMetricGroups = groupsWithFrozenOptionsOnly(selectedMetrics);
    setSelectedDimensions(frozenDimensionGroups);
    setSelectedMetrics(frozenMetricGroups);
    setColumnOrder([
      {
        title: COLUMN_ORDER[0].title,
        options: frozenDimensionGroups.flatMap((item) => item.options),
      },
      {
        title: COLUMN_ORDER[1].title,
        options: frozenMetricGroups.flatMap((item) => item.options),
      },
    ]);
  };

  const handleDimensionSelection = (dimens) => {
    const metricsCount = selectedMetrics.flatMap((m) => m.options).length;
    const newDimensionsCount = dimens.flatMap((d) => d.options).length;
    if (newDimensionsCount + metricsCount > MAX_COLUMNS) return;

    const currentDate = dimens?.find((item) => item.title === "Date");
    let newDimensions = dimens;
    if (!currentDate || currentDate.options.length === 1) {
      newDimensions = dimens;
    } else {
      const prevDate = selectedDimensions.find((item) => item.title === "Date");
      const options = currentDate.options.filter(
        (item) => item?.name !== prevDate.options[0]?.name
      );
      if (!!options) {
        newDimensions = [
          ...dimens.filter((item) => item.title !== "Date"),
          { ...prevDate, options },
        ];
      }
    }

    setSelectedDimensions(newDimensions);
    onChange?.(newDimensions);
    setColumnOrder((colOrder) => {
      const selected = [
        ...newDimensions.flatMap((item) => item.options),
        ...selectedMetrics.flatMap((item) => item.options),
      ];
      const newEntry = newDimensions
        .flatMap((item) => item.options)
        .filter((item) => !colOrder[1]?.options?.find((opt) => opt.key === item.key))
        .find((item) => !colOrder[0]?.options?.find((opt) => opt.key === item.key));
      const removed = [...(colOrder[0]?.options || []), ...(colOrder[1]?.options || [])].find(
        (item) => !selected.find((opt) => opt.key === item.key)
      );
      let newOrder = [
        {
          title: COLUMN_ORDER[0].title,
          options: colOrder[0]?.options || [],
        },
        {
          ...colOrder[1],
          options: colOrder[1]?.options || [],
        },
      ];
      if (!!removed) {
        const dimensions = [
          ...newOrder.map((item) => {
            const filtered = [...item.options.filter((opt) => opt.key !== removed.key)];
            return {
              ...item,
              options: filtered,
            };
          }),
        ];
        newOrder = [...dimensions];
      }
      if (!!newEntry) {
        const dimensions = [...(newOrder[0]?.options || []), newEntry];
        newOrder[0].options = dimensions.slice(0, MAX_FREEZE_LENGTH);
        newOrder[1].options = [
          ...dimensions.slice(MAX_FREEZE_LENGTH),
          ...(newOrder[1]?.options || []),
        ];
      }
      return newOrder;
    });
  };

  const handleMetricsSelection = (selection) => {
    const dimensionsCount = selectedDimensions.flatMap((d) => d.options).length;
    const newMetricsCount = selection.flatMap((m) => m.options).length;
    if (dimensionsCount + newMetricsCount > MAX_COLUMNS) return;
    setSelectedMetrics(selection);
    setColumnOrder((colOrder) => {
      const selected = [
        ...selection.flatMap((item) => item.options),
        ...selectedDimensions.flatMap((item) => item.options),
      ];
      const newEntry = selection
        .flatMap((item) => item.options)
        .filter((item) => !colOrder?.[0]?.options?.find((opt) => opt.key === item.key))
        .find((item) => !colOrder?.[1]?.options?.find((opt) => opt.key === item.key));
      let metrics;
      if (!!newEntry) {
        metrics = [...(colOrder?.[1]?.options || []), newEntry];
        return [
          {
            title: COLUMN_ORDER[0].title,
            options: colOrder?.[0]?.options || [],
          },
          {
            title: COLUMN_ORDER[1].title,
            options: metrics,
          },
        ];
      } else {
        const combined = [...colOrder[0].options, ...colOrder[1].options];
        const removed = combined.find((item) => !selected.find((opt) => opt.key === item.key));
        metrics = colOrder.map((item) => ({
          ...item,
          options: item.options.filter((opt) => opt.key !== removed.key),
        }));
        return metrics;
      }
    });
  };

  useEffect(() => {
    if (!!selections?.dimensions?.length) {
      setSelectedDimensions(selections.dimensions);
    } else {
      setSelectedDimensions([]);
    }
    if (!!selections?.metrics?.length) {
      setSelectedMetrics(selections.metrics);
    } else {
      setSelectedMetrics([]);
    }
    if (!!selections?.order?.length) {
      setColumnOrder(selections.order);
    } else {
      setColumnOrder([]);
    }
  }, [JSON.stringify(selections)]);

  const disabled =
    selectedDimensions.length === 0 || selectedMetrics.length === 0 || !metrics?.length;
  const totalSelectedCount =
    selectedDimensions.flatMap((d) => d.options).length +
    selectedMetrics.flatMap((m) => m.options).length;
  const dimensionsSelectedCount = selectedDimensions.flatMap((d) => d.options).length;
  const metricsSelectedCount = selectedMetrics.flatMap((m) => m.options).length;

  return (
    <ColumnSelectionContainer>
      <Header>
        <HeaderRow>
          <Title>Manage columns</Title>
          <Icon
            name="close"
            width="16"
            height="16"
            style={{ cursor: "pointer" }}
            onClick={onClose}
          />
        </HeaderRow>
        <SubHeader>
          You can select up to <span style={{ fontWeight: "500" }}>50 columns</span> in total.
        </SubHeader>
      </Header>
      <Body>
        <MultiselectList
          type="dimension"
          options={dimensions}
          value={selectedDimensions}
          title="Dimensions"
          max={3}
          onChange={handleDimensionSelection}
          maxTotal={MAX_COLUMNS}
          otherSectionSelectedCount={metricsSelectedCount}
        />
        <MultiselectList
          type="metric"
          options={metrics}
          value={selectedMetrics}
          title="Metrics"
          max={5}
          onChange={handleMetricsSelection}
          maxTotal={MAX_COLUMNS}
          otherSectionSelectedCount={dimensionsSelectedCount}
        />
        <Reorder
          title="Selected columns"
          frozen={selectedDimensions}
          scrolls={selectedMetrics}
          order={columnOrder}
          onChange={(newOrder) => setColumnOrder(normalizeOrder(newOrder))}
        />
      </Body>
      <Footer>
        <Button text="Reset" onClick={handleReset} />
        <Tooltip text={disabled ? "Select atleast 1 column in each type" : ""}>
          <Button text="Apply changes" type="submit" disabled={disabled} onClick={handleSubmit} />
        </Tooltip>
      </Footer>
    </ColumnSelectionContainer>
  );
};

export default ColumnSelection;
