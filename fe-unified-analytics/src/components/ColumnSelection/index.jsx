import React, { useEffect, useRef, useState } from "react";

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

const ColumnSelection = ({ dimensions, metrics, selections, onSubmit, onClose, onChange }) => {
  const [selectedDimensions, setSelectedDimensions] = useState([]);
  const [selectedMetrics, setSelectedMetrics] = useState([]);
  const [columnOrder, setColumnOrder] = useState([]);
  /** Avoid sync loop: parent echoes draft via `onChange` → skip re-applying identical `selections`. */
  const lastEmittedSelectionsSigRef = useRef(null);

  const emitDraftToParent = (draft) => {
    if (!onChange) return;
    lastEmittedSelectionsSigRef.current = JSON.stringify(draft);
    onChange(draft);
  };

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
    const nextOrder = [
      {
        title: COLUMN_ORDER[0].title,
        options: frozenDimensionGroups.flatMap((item) => item.options),
      },
      {
        title: COLUMN_ORDER[1].title,
        options: frozenMetricGroups.flatMap((item) => item.options),
      },
    ];
    setSelectedDimensions(frozenDimensionGroups);
    setSelectedMetrics(frozenMetricGroups);
    setColumnOrder(nextOrder);
    emitDraftToParent({
      dimensions: frozenDimensionGroups,
      metrics: frozenMetricGroups,
      order: nextOrder,
    });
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
    setColumnOrder((colOrder) => {
      const selected = [
        ...newDimensions.flatMap((item) => item.options),
        ...selectedMetrics.flatMap((item) => item.options),
      ];
      const isStillSelected = (opt) =>
        selected.some((s) => s.key === opt.key && s.name === opt.name);

      let newOrder = [
        {
          title: COLUMN_ORDER[0].title,
          options: (colOrder[0]?.options || []).filter(isStillSelected),
        },
        {
          ...colOrder[1],
          title: COLUMN_ORDER[1].title,
          options: (colOrder[1]?.options || []).filter(isStillSelected),
        },
      ];

      const orderedKeys = new Set(
        [...newOrder[0].options, ...newOrder[1].options].map((o) => `${o.key}\0${o.name}`)
      );
      const dimensionOptsToAdd = newDimensions
        .flatMap((item) => item.options)
        .filter((opt) => !orderedKeys.has(`${opt.key}\0${opt.name}`));

      for (const newEntry of dimensionOptsToAdd) {
        const dimensions = [...(newOrder[0]?.options || []), newEntry];
        newOrder[0].options = dimensions.slice(0, MAX_FREEZE_LENGTH);
        newOrder[1].options = [
          ...dimensions.slice(MAX_FREEZE_LENGTH),
          ...(newOrder[1]?.options || []),
        ];
      }

      emitDraftToParent({
        dimensions: newDimensions,
        metrics: selectedMetrics,
        order: newOrder,
      });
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
      const isStillSelected = (opt) =>
        selected.some((s) => s.key === opt.key && s.name === opt.name);

      let newOrder = [
        {
          title: COLUMN_ORDER[0].title,
          options: (colOrder?.[0]?.options || []).filter(isStillSelected),
        },
        {
          title: COLUMN_ORDER[1].title,
          options: (colOrder?.[1]?.options || []).filter(isStillSelected),
        },
      ];

      const orderedKeys = new Set(
        [...newOrder[0].options, ...newOrder[1].options].map((o) => `${o.key}\0${o.name}`)
      );
      const metricOptsToAdd = selection
        .flatMap((item) => item.options)
        .filter((opt) => !orderedKeys.has(`${opt.key}\0${opt.name}`));

      if (!metricOptsToAdd.length) {
        emitDraftToParent({
          dimensions: selectedDimensions,
          metrics: selection,
          order: newOrder,
        });
        return newOrder;
      }

      let metrics = [...(newOrder[1]?.options || []), ...metricOptsToAdd];
      const nextOrder = [
        {
          title: COLUMN_ORDER[0].title,
          options: newOrder[0]?.options || [],
        },
        {
          title: COLUMN_ORDER[1].title,
          options: metrics,
        },
      ];
      emitDraftToParent({
        dimensions: selectedDimensions,
        metrics: selection,
        order: nextOrder,
      });
      return nextOrder;
    });
  };

  const selectionsSerialized = JSON.stringify(selections ?? null);

  useEffect(() => {
    if (selectionsSerialized === lastEmittedSelectionsSigRef.current) {
      lastEmittedSelectionsSigRef.current = null;
      return;
    }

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
  }, [selectionsSerialized]);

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
          onChange={(newOrder) => {
            const normalized = normalizeOrder(newOrder);
            setColumnOrder(normalized);
            emitDraftToParent({
              dimensions: selectedDimensions,
              metrics: selectedMetrics,
              order: normalized,
            });
          }}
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
