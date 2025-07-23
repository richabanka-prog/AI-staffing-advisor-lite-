import { useState, useMemo } from "react";

import {
  AnalyticsContainer,
  Row,
  FirstRow,
  FirstRowCol0,
  FirstRowCol1,
  FirstRow00,
  SkeletonContainer,
  FiltersContainer,
} from "./styles";

import AdvancedFilters from "../../components/AdvancedFilters";

import { WIDGETS, getAdvancedFilterOptions } from "./helpers";
import { parseData } from "./dataParsers";
import data from "../../predictions_v2.csv";
import sourcerData from "../../predictions_with_source_v2.csv";

const Analytics = ({ filters, onDetailedInsights }) => {
  const [advancedFilters, setAdvancedFilters] = useState([]);
  const [source, setSource] = useState("Sponsored");

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions()
  }, [])

  return (
    <AnalyticsContainer>
      <FiltersContainer>
        <AdvancedFilters
          filters={advancedFilterOptions}
          data={data}
          sourcerData={sourcerData}
          className="PredictiveAnalyticsFilters"
          disabled={false}
          value={advancedFilters}
          fetchSuggestionsFromParent={false}
          onChange={setAdvancedFilters}
        />
      </FiltersContainer>
      <FirstRow
      // style={{ maxHeight: '875px' }}
      >
        <FirstRowCol0>
          <FirstRow00>
            {
              WIDGETS?.[0]?.slice(0, 2)?.map(widget => (
                <SkeletonContainer style={{ flex: widget.widgetPosition.width, maxHeight: '250px', minHeight: '250px' }} key={widget.widgetId}>
                  <widget.Component
                    data={parseData(widget.widgetId, filters)}
                    config={widget.config}
                  />
                </SkeletonContainer>
              ))
            }
          </FirstRow00>
          {
            WIDGETS?.[0]?.slice(2, 3)?.map(widget => (
              <SkeletonContainer style={{ flex: widget.widgetPosition.width, minHeight: '300px' }} key={widget.widgetId}>
                <widget.Component
                  data={parseData(widget.widgetId, filters)}
                  config={widget.config}
                  onDetailedInsights={onDetailedInsights}
                />
              </SkeletonContainer>
            ))
          }
        </FirstRowCol0>
        <FirstRowCol1
          style={{ maxHeight: '875px' }}
        >
          {
            WIDGETS?.[0]?.slice(3)?.map(widget => (
              <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                <widget.Component
                  data={parseData(widget.widgetId, filters)}
                  config={widget.config}
                />
              </SkeletonContainer>
            ))
          }
        </FirstRowCol1>
      </FirstRow>
      {
        !!WIDGETS?.slice(1)?.length && WIDGETS.slice(1).map((row, index) => (
          <Row key={row[0]?.widgetId} index={index}>
            {
              row.map(widget => (
                <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                  <widget.Component
                    data={parseData(widget.widgetId, filters, source)}
                    config={widget.config}
                    onSourceChange={setSource}
                    source={source}
                  />
                </SkeletonContainer>
              ))
            }
          </Row>
        ))
      }
    </AnalyticsContainer>
  );
}

export default Analytics;