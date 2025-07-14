import { useMemo, useState } from "react";
import {
  TeamPerformanceContainer,
  FiltersContainer,
  ContentContainer,
  Row,
  SkeletonContainer,
  SelectedFilters,
} from "./styles";

import Subheader from "../../components/common/Subheader";
import Icon from "../../components/common/Icon";
import GlobalFilters from "./GlobalFilters";

import { getWidgets } from "./helpers";
import mainData from "./team_performance_main_dashboard.json";
import jobClassData from "./team_performance_job_class_dashboard.json";
import jobTypeData from "./team_performance_job_type_dashboard.json";
import sourcerPerformanceData from "./team_performance_sourcers_dashboard.json";

import Button from "../../components/common/Button";

const TeamPerformance = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(null);

  const data = useMemo(() => {
    switch (selectedFilter?.title) {
      case "Sourcer performance":
        return sourcerPerformanceData;
      case "Job class":
        return jobClassData;
      case "Job type":
        return jobTypeData;
      default:
        return mainData;
    }
  }, [selectedFilter])

  const widgets = useMemo(() => {
    return getWidgets(data)
  }, [data])


  return (
    <TeamPerformanceContainer>
      <Subheader
        title="Sourcer Performance"
        showSaveSchedule={false}
      />
      <FiltersContainer>
        <Icon name="filter" />
        <span style={{ cursor: "pointer" }} onClick={() => setShowFilters(!showFilters)}>+ Add Filters</span>
        {
          selectedFilter && (
            <SelectedFilters>
              <Button text={selectedFilter.title} onClick={() => setSelectedFilter(null)} icon="close"
                style={{
                  padding: "0.5rem 1rem"
                }} />
            </SelectedFilters>
          )
        }
        {
          showFilters && (
            <GlobalFilters
              filters={data.metadata.filters}
              onClose={() => setShowFilters(false)}
              onSubmit={(filter) => {
                setSelectedFilter(filter);
                setShowFilters(false);
              }}
            />
          )
        }
      </FiltersContainer>
      <ContentContainer>
        {
          !!widgets?.length && widgets.map((row, index) => (
            <Row key={row[0]?.widgetId} index={index}>
              {
                row.map(widget => (
                  <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                    <widget.Component
                      data={widget.data}
                      config={widget.config}
                    />
                  </SkeletonContainer>
                ))
              }
            </Row>
          ))
        }
      </ContentContainer>
    </TeamPerformanceContainer>
  );
}

export default TeamPerformance;
