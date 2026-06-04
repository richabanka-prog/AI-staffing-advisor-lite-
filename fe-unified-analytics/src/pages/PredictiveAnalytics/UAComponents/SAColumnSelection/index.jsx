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

import Icon from "../../../../components/common/Icon";
import Button from "../../../../components/common/Button";
import MultiselectList from "../../../../components/common/MultiselectList";
import LightTooltip from "../../components/LightTooltip";
import Mixpanel from "../../../../services/MixPanel";
import SAReorder from "./SAReorder";

import { COLUMN_ORDER, MAX_FREEZE_LENGTH } from "../../../Reports/helpers";

const MAX_COLUMNS = 50;

const SAColumnSelection = ({
  dimensions,
  metrics,
  selections,
  onSubmit,
  onClose,
  maxPinnedColumns = MAX_FREEZE_LENGTH,
}) => {
  const PINNED_TITLE = `Pinned columns (Max ${maxPinnedColumns})`;
  const SCROLLABLE_TITLE = COLUMN_ORDER[1].title;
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

  const handleReset = () => {
    setSelectedDimensions([]);
    setSelectedMetrics([]);
    let newOrder = [
      {
        title: PINNED_TITLE,
        options: [],
      },
      {
        title: SCROLLABLE_TITLE,
        options: [],
      },
    ];
    setColumnOrder(newOrder);
  };

  const handleDimensionSelection = (dimens) => {
    const metricsCount = selectedMetrics.flatMap((m) => m.options).length;
    const newDimensionsCount = dimens.flatMap((d) => d.options).length;
    if (newDimensionsCount + metricsCount > MAX_COLUMNS) return;

    const currentDate = dimens?.find((item) => item.title === "Date");
    let newDimensions = dimens;
    if (!currentDate) {
      setSelectedDimensions(dimens);
    } else if (currentDate.options.length === 1) {
      setSelectedDimensions(dimens);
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
        setSelectedDimensions(newDimensions);
      }
    }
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
          title: PINNED_TITLE,
          options: colOrder[0]?.options || [],
        },
        {
          title: SCROLLABLE_TITLE,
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
        newOrder[0].options = dimensions.slice(0, maxPinnedColumns);
        newOrder[1].options = [
          ...dimensions.slice(maxPinnedColumns),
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
            title: PINNED_TITLE,
            options: colOrder?.[0]?.options || [],
          },
          {
            title: SCROLLABLE_TITLE,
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
  }, [selections]);

  const disabled =
    selectedDimensions.length === 0 || selectedMetrics.length === 0 || !metrics?.length;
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
        <SAReorder
          title="Column layout"
          frozen={selectedDimensions}
          scrolls={selectedMetrics}
          order={columnOrder}
          onChange={setColumnOrder}
          maxPinnedColumns={maxPinnedColumns}
        />
      </Body>
      <Footer>
        <Button text="Reset" onClick={handleReset} />
        <LightTooltip title={disabled ? "Select atleast 1 column in each type" : ""} arrow>
          {/* span wrapper: MUI Tooltip needs a non-disabled, ref-forwarding child to receive hover
              events (a disabled <Button> emits none). */}
          <span>
            <Button text="Apply changes" type="submit" disabled={disabled} onClick={handleSubmit} />
          </span>
        </LightTooltip>
      </Footer>
    </ColumnSelectionContainer>
  );
};

export default SAColumnSelection;
