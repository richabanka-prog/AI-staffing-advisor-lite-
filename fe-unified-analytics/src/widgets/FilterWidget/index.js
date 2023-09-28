import React, { useEffect, useMemo, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

import {
  FilterWidgetContainer,
  Header,
  GroupContainer,
  GroupTitle,
  Option,
  Options,
  Selection,
  Footer,
  EmptyContainer,
  Body,
  DragAndDropIconContainer,
  BlankLine,
} from "./styles";

import Checkbox from "../../components/common/Checkbox";
import EmptyText from "../../components/common/EmptyText";
import Button from "../../components/common/Button";
import RadioButton from "../../components/common/RadioButton";
import Title from "../../components/common/Title";
import { activeDragAndDrop, dragAndDrop } from "../../assets/icons";
import { HIRING_FUNNEL_CONFIG_HOME } from "../../constants/AppConstants";

const FilterWidget = ({
  data,
  config,
  filters,
  onFilterChange,
  dashboardKey,
}) => {
  const [selected, setSelected] = useState([]);
  const [filtersAfterApply, setFiltersAfterApply] = useState(filters);

  const handleSelect = (option) => {
    if (!selected.includes(option)) {
      setSelected((sel) => [...sel, option]);
    } else {
      setSelected((sel) => sel.filter((item) => item !== option));
    }
  };

  const onSubmit = () => {
    const final = [];
    if (!!filterConfig?.groups) {
      filterConfig.groups.forEach((item) => {
        item.options.forEach((option) => {
          if (selected.includes(option.displayValue)) {
            final.push(option);
          }
        });
      });
    } else {
      filterConfig.options.forEach((item) => {
        if (selected.includes(item.displayValue)) {
          final.push(item);
        }
      });
    }
    if (onFilterChange) {
      if (filterConfig.updateFilterOnSubmit) {
        let payload = null;
        if (filterConfig.combineFilterValues) {
          payload = {
            [filterConfig.filtersToUpdate[0].name]: final
              .map((item) => item.displayValue)
              .join(","),
          };
        } else {
          payload = {
            ...filterConfig.filtersToUpdate.reduce(
              (acc, lf, index) => ({
                ...acc,
                [lf.name]: final[index].displayValue,
              }),
              {}
            ),
          };
        }
        setFiltersAfterApply(final.map((item) => item.displayValue));
        onFilterChange(payload);
      }
    }
  };

  const handleRadioButtonSelect = (option) => {
    const payload = {
      [filterConfig.filtersToUpdate[0].name]: option,
    };
    setSelected([option]);
    onFilterChange(payload);
  };

  const onReset = () => {
    setSelected(filtersAfterApply);
  };

  useEffect(() => {
    console.time("perf::filter-start");
  }, []);

  const filterConfig = useMemo(() => {
    if (data?.length && !!config) {
      if (!!config?.groups) {
        if (!data[0]?.["filter_data.conversion"]) {
          return {
            ...config,
            groups: [
              {
                ...config.groups[0],
                options: data
                  ?.slice(0, config.groups[0].length)
                  .map((item) => ({
                    displayValue: item[config.metricTargetKey],
                    filterKey: item[config.filterTargetKey],
                  })),
              },
              {
                ...config.groups[1],
                options: data?.slice(config.groups[0].length).map((item) => ({
                  displayValue: item[config.metricTargetKey],
                  filterKey: item[config.filterTargetKey],
                })),
              },
            ],
          };
        }

        return {
          ...config,
          groups: config.groups.map((group) => ({
            ...group,
            options: data
              .filter(
                (dataObj) => dataObj?.["filter_data.conversion"] === group?.name
              )
              ?.map((item) => ({
                displayValue: item[config.metricTargetKey],
                filterKey: item[config.filterTargetKey],
              })),
          })),
        };
      } else {
        return {
          ...config,
          options: data.map((item) => ({
            displayValue: item[config.metricTargetKey],
            filterKey: item[config.filterTargetKey],
          })),
        };
      }
    }
    return config;
  }, [data, config]);

  useEffect(() => {
    if (filterConfig?.maxSelection && selected.length === 0) {
      if (
        filterConfig?.groups?.[0]?.options &&
        filterConfig?.groups?.[1]?.options
      ) {
        const select = [
          ...filterConfig.groups[0].options.map((item) => item.displayValue),
          ...filterConfig.groups[1].options.map((item) => item.displayValue),
        ]
          .filter(Boolean)
          .slice(0, config.maxSelection);
        setSelected(select);
        console.timeEnd("perf::filter-start");
        const final = [];
        filterConfig.groups.forEach((item) => {
          item.options.forEach((option) => {
            if (select.includes(option.displayValue)) {
              final.push(option);
            }
          });
        });
        if (filterConfig?.updateFilterOnSubmit) {
          let payload = null;
          if (filterConfig?.combineFilterValues) {
            payload = {
              [filterConfig?.filtersToUpdate[0].name]: final
                .map((item) => item.displayValue)
                .join(","),
            };
            setFiltersAfterApply(final.map((item) => item.displayValue));
          }
          onFilterChange(payload);
        }
      }
    }
    if (!!filterConfig?.getInitFiltersFromData && !!filterConfig?.options) {
      const initFilters = filterConfig.options.filter((item) =>
        filters.includes(item.displayValue.toLowerCase())
      );
      setSelected(initFilters.map((i) => i.displayValue));
      console.timeEnd("perf::filter-start");
    }
  }, [
    filterConfig?.maxSelection,
    filterConfig?.groups,
    filterConfig?.getInitFiltersFromData,
    filterConfig?.options,
    filters,
  ]);

  const isInitialAndCurrentFiltersSame = useMemo(() => {
    if (!filtersAfterApply || !selected) {
      return false;
    }

    const initialFiltersString = filtersAfterApply.slice().join(", ");
    const selectedFiltersString = selected.slice().join(", ");
    return initialFiltersString === selectedFiltersString;
  }, [selected, filtersAfterApply]);

  const isPreSelectedItem = (displayValue) => {
    if (!filtersAfterApply) {
      return false;
    }
    return filtersAfterApply.includes(displayValue);
  };

  const onDragEnd = (result, key) => {
    if (
      !result.destination ||
      dashboardKey !== HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey
    ) {
      return;
    }

    if (key) {
      // for grouped checkboxes
      const { source, destination } = result;

      // Find the source and destination groups
      const sourceGroup = filterConfig.groups.find(
        (group) => group.name === source.droppableId
      );
      const destinationGroup = filterConfig.groups.find(
        (group) => group.name === destination.droppableId
      );

      if (!sourceGroup || !destinationGroup) {
        return; // Invalid source or destination
      }

      // Get the dragged option
      const draggedOption = sourceGroup.options[source.index];

      // Remove the dragged option from the source group
      sourceGroup.options.splice(source.index, 1);

      // Insert the dragged option into the destination group
      destinationGroup.options.splice(destination.index, 0, draggedOption);

      const final = [];

      filterConfig.groups.forEach((item) => {
        item.options.forEach((option) => {
          if (selected.includes(option.displayValue)) {
            final.push(option.displayValue);
          }
        });
      });
      setSelected(final);
    }
  };

  const isDragAndDropEnabled =
    dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey;

  return (
    <FilterWidgetContainer>
      <Header>
        <Title text={!!filterConfig?.title ? filterConfig.title : ""} />
        {!!filterConfig?.selectionText && (
          <Selection>{filterConfig.selectionText}</Selection>
        )}
      </Header>
      {data?.length && filterConfig.inputType === "checkbox" && <BlankLine />}
      {!data?.length && (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
      <Body>
        {!!data?.length &&
          filterConfig?.groups &&
          filterConfig.groups.map((item) => (
            <GroupContainer key={item.name}>
              {item.name && item?.options?.length ? (
                <GroupTitle>{item.name}</GroupTitle>
              ) : null}
              <DragDropContext
                onDragEnd={(result) => onDragEnd(result, item.name)}
              >
                <Droppable droppableId={item.name}>
                  {(provided) => (
                    <Options
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                    >
                      {!!item?.options &&
                        item.options.map((option, index) => (
                          <Draggable
                            key={option.displayValue}
                            draggableId={option.displayValue}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <Option
                                key={option.displayValue}
                                ref={provided.innerRef}
                                isHiringFunnelViewMore={isDragAndDropEnabled}
                                className={
                                  snapshot.isDragging ? "isDraging" : ""
                                }
                                {...provided.draggableProps}
                              >
                                <Checkbox
                                  type={item.inputType}
                                  id={option.displayValue}
                                  label={option.displayValue}
                                  checked={selected.includes(
                                    option.displayValue
                                  )}
                                  name={item.name}
                                  disabled={
                                    !selected.includes(option.displayValue) &&
                                    selected.length ===
                                      filterConfig?.maxSelection
                                  }
                                  onChange={() =>
                                    handleSelect(option.displayValue)
                                  }
                                  isPreSelected={isPreSelectedItem(
                                    option.displayValue
                                  )}
                                />
                                <DragAndDropIconContainer
                                  {...provided.dragHandleProps}
                                  isDragging={snapshot.isDragging}
                                  shouldShow={isDragAndDropEnabled}
                                >
                                  <img
                                    src={
                                      snapshot.isDragging
                                        ? activeDragAndDrop
                                        : dragAndDrop
                                    }
                                    alt="Drag and Drop icon"
                                  />
                                </DragAndDropIconContainer>
                              </Option>
                            )}
                          </Draggable>
                        ))}
                      {provided.placeholder}
                    </Options>
                  )}
                </Droppable>
              </DragDropContext>
            </GroupContainer>
          ))}
        {!!data?.length && !filterConfig?.groups && !!filterConfig?.options && (
          <Options>
            {filterConfig.options.map((option) => (
              <Option key={option.displayValue}>
                {filterConfig?.inputType === "checkbox" ? (
                  <Checkbox
                    id={option.displayValue}
                    label={option.displayValue}
                    checked={selected.includes(option.displayValue)}
                    name={option.displayValue}
                    disabled={
                      !selected.includes(option.displayValue) &&
                      selected.length === filterConfig?.maxSelection
                    }
                    onChange={() => handleSelect(option.displayValue)}
                    isPreSelected={isPreSelectedItem(option.displayValue)}
                  />
                ) : (
                  <RadioButton
                    id={option.displayValue}
                    label={option.displayValue}
                    checked={selected.includes(option.displayValue)}
                    name={option.displayValue}
                    disabled={
                      !selected.includes(option.displayValue) &&
                      selected.length === filterConfig?.maxSelection
                    }
                    onChange={() =>
                      handleRadioButtonSelect(option.displayValue)
                    }
                  />
                )}
              </Option>
            ))}
          </Options>
        )}
      </Body>
      {data?.length > 0 && filterConfig?.inputType === "checkbox" && (
        <Footer>
          <Button text="Reset" onClick={onReset} style={{ flex: "1" }} />
          <Button
            text="Apply"
            style={{ flex: "1" }}
            type="submit"
            disabled={
              selected.length === 0 ||
              (filterConfig?.selectMax &&
                selected.length !== filterConfig?.maxSelection) ||
              isInitialAndCurrentFiltersSame
            }
            onClick={onSubmit}
          />
        </Footer>
      )}
    </FilterWidgetContainer>
  );
};

export default FilterWidget;
