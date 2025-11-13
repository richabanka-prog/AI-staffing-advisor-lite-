import React, { useCallback, useEffect, useMemo, useState } from "react";

import {
  PerformanceMetricsContainer,
  Header,
  TitleContainer,
  DownloadContainer,
  PaginationContainer,
  Body,
  ProjectedSpend,
  Pacing,
  Note,
} from "./styles";

import Title from "../../../components/common/Title";
import Table from "../../../components/common/Table";
import Pagination from "../../../components/common/Pagination";
import Dropdown from "../../../components/common/Dropdown";
import Dimension from "./Dimension";
import PerformanceFilters from "./PerformanceFilters";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { COMMON_COLUMNS, parseMetricsData } from "./helpers";
import { DATE_OPTIONS, DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getCurrencyKey } from "../../../utils/helpers";
import Mixpanel from "../../../services/MixPanel";

const PerformanceMetrics = ({
  data,
  config,
  filters,
  uiConfig,
  onFilterChange,
  onGlobalFilterChange,
  onDownload
}) => {
  const [level, setLevel] = useState(null);
  const [page, setPage] = useState(1);

  const currencyKey = getCurrencyKey(data);

  const onSortFilterChange = (option) => {
    if (onFilterChange) {
      onFilterChange({
        field: config?.sortFilterKey,
        value: option?.key,
      });
      Mixpanel.trackEvent("Performance Breakdown Widget Action", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
        [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option,
        [MIXPANEL_ATTRIBUTES_KEY.LEVEL_SELECTED]: level?.display,
      });
    }
  };

  const handleLevelChange = (option) => {
    if (onFilterChange) {
      onFilterChange({
        field: config?.levelFilterKey,
        value: option.key,
      });
      Mixpanel.trackEvent("Performance Breakdown Widget Action", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
        [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: filters?.sort,
        [MIXPANEL_ATTRIBUTES_KEY.LEVEL_SELECTED]: option?.display,
      });
    }
  };

  const getEntityElement = (data, index, filters) => {
    return (
      <Dimension
        data={data}
        filters={filters}
        onFilterChange={onGlobalFilterChange}
        index={index}
      />
    );
  };

  const getProjectedSpend = useCallback(
    (data) => {
      if (data.projectedSpend === "N/A") return "-";
      if (!data.pacing) return "-";
      const { projectedSpend, pacing } = data;
      const pacingNum = Number(pacing?.split("%")[0]) || 0;
      let color = (() => {
        if (pacingNum < 70 || pacingNum > 105) return "#E06553";
        if (
          (pacingNum > 70 && pacingNum <= 85) ||
          (pacingNum > 100 && pacingNum <= 105)
        )
          return "#EC9135";
        if (pacingNum > 85 && pacingNum <= 100) return "#5D9D52";
      })();
      return (
        <ProjectedSpend>
          {projectedSpend}&nbsp;
          {!!pacing && (
            <span>
              (<Pacing color={color}>{pacing}</Pacing>)
            </span>
          )}
        </ProjectedSpend>
      );
    },
    [data]
  );

  const filteredData = useMemo(() => {
    if (data?.length) {
      return data.slice((page - 1) * 10, (page - 1) * 10 + 10);
    }
    return [];
  }, [page, data]);

  const tableData = useMemo(() => {
    if (!!filteredData?.length && !!config && !!filters?.date && !!level) {
      let tData = [];
      const parsedData = parseMetricsData(filteredData, config, currencyKey);
      parsedData.forEach((entity, index) => {
        tData.push({
          id: JSON.stringify(entity),
          elements: [
            {
              id: 1,
              element: getEntityElement(entity, index, filters),
            },
            {
              id: 2,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.spend}
                </div>
              ),
            },
            {
              id: 3,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.budget}
                </div>
              ),
            },
            {
              id: 4,
              element: (
                <div className="Table__right-align Table__text">
                  {getProjectedSpend(entity)}
                </div>
              ),
            },
            ...(!!config?.showMediaSpend ? ([{
              id: 12,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.mediaSpend}
                </div>
              ),
            }]) : []),
            ...(!!config?.showFiscalWeek ? ([{
              id: 15,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.fiscalWeek}
                </div>
              ),
            }]) : []),
            {
              id: 5,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.clicks}
                </div>
              ),
            },
            ...(!config?.isAmazonDSP ? ([{
              id: 6,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.cpc}
                </div>
              ),
            }]) : []),
            ...(!!config?.isAmazonDSP ? ([{
              id: 7,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.applyStarts}
                </div>
              ),
            }]) : ([{
              id: 7,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.applies}
                </div>
              ),
            }])),
            ...(!!config?.isAmazonDSP ? ([{
              id: 8,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.cpas}
                </div>
              ),
            }]) : ([{
              id: 8,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.cpa}
                </div>
              ),
            }])),
            ...(!config?.isAmazonDSP ? ([{
              id: 13,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.targetCpa}
                </div>
              ),
            }]) : []),
            ...(!config?.isAmazonDSP ? ([{
              id: 9,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.cta || "-"}
                </div>
              ),
            }]) : []),
            ...(!!config?.isAmazonDSP ? ([{
              id: 15,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.ctas}
                </div>
              ),
            }]) : []),
            ...(!config?.isAmazonDSP ? ([{
              id: 10,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.hires}
                </div>
              ),
            }]) : []),
            ...(!config?.isAmazonDSP ? ([{
              id: 11,
              element: (
                <div className="Table__right-align Table__text">
                  {entity.cph}
                </div>
              ),
            }]) : []),
          ],
        });
      });

      if (
        filters?.date?.includes("this month") ||
        DATE_OPTIONS.find(
          (item) => item.key === "this month"
        ).getDateFilterString() === filters?.date
      ) {
        return tData;
      }
      return tData.map((item) => ({
        id: item.id,
        elements: item.elements.filter(
          (_, index) => index !== 2 && index !== 3
        ),
      }));
    }
    return null;
  }, [filteredData, filters?.date, config, level]);

  const pageCount = useMemo(() => {
    if (data?.length) {
      return Math.ceil(data.length / 10) || 1;
    }
    return 0;
  }, [data]);

  const columns = useMemo(() => {
    let cols = [level?.display, ...COMMON_COLUMNS]
      .filter(item => item === "media spend" ? !!config?.showMediaSpend : true)
      .filter(item => ["CPC", "Target CPA", "CPH", "hires", "CTA %"].includes(item) ? !config?.isAmazonDSP : true)
      .filter(item => item === "CTAS %" ? !!config?.isAmazonDSP : true)
      .map(item => item === "hires" ? (!!config?.showMediaSpend ? "D1S" : item) : item)
      .map(item => item === "applies" ? (!!config?.showMediaSpend ? "COE" : item) : item)
      .map(item => item === "CPA" ? (!!config?.isAmazonDSP ? "CPAS" : item) : item)
      .map(item => item === "applies" ? (!!config?.isAmazonDSP ? "Apply starts" : item) : item)
    if (
      filters?.date?.includes("this month") ||
      DATE_OPTIONS.find(
        (item) => item.key === "this month"
      ).getDateFilterString() === filters?.date
    ) {
      return cols.map((item, index) =>
        index !== 0 ? (
          <div className="Table__right-align Table__title">{item}</div>
        ) : (
          item
        )
      );
    }
    return cols
      .filter((_, index) => index !== 2 && index !== 3)
      .map((item, index) =>
        index !== 0 ? (
          <div className="Table__right-align Table__title">{item}</div>
        ) : (
          item
        )
      );
  }, [level, filters, level, config]);

  useEffect(() => {
    setPage(1);
  }, [data]);

  useEffect(() => {
    if (!!filters?.level && !!config?.levelOptions)
      setLevel(config.levelOptions.find((item) => item.key === filters.level));
  }, [filters, config?.levelOptions]);

  const getCustomOptionStyle = () => {
    if (uiConfig?.width > DEVICE_SIZES_PX.MOBILE) {
      return {};
    }
    return {
      minWidth: "10rem",
      maxWidth: "10rem",
    };
  };

  const getCustomOptionsContainerStyle = () => {
    if (uiConfig?.width > DEVICE_SIZES_PX.MOBILE) {
      return {
        minWidth: "100%",
      };
    }
    return {
      left: "auto",
      right: "0",
    };
  };

  return (
    <PerformanceMetricsContainer>
      <Header>
        <TitleContainer>
          <Title text="Performance breakdown" />
          <Dropdown
            options={config?.levelOptions}
            idKey="key"
            valueKey="display"
            selected={level}
            className="Table-dropdown"
            onChange={handleLevelChange}
            customOptionStyle={getCustomOptionStyle()}
            customOptionsContainerStyle={getCustomOptionsContainerStyle()}
          />
        </TitleContainer>
        <DownloadContainer>
          <PerformanceFilters
            options={config?.sortOptions}
            selected={filters?.sort}
            onChange={onSortFilterChange}
          />
          {
            (!!onDownload) && (
              <WidgetDownload onDownload={onDownload} />
            )
          }
        </DownloadContainer>
      </Header>
      <Body>
        <Table columns={columns} data={tableData} />
        {
          pageCount > 0 && (
            <PaginationContainer>
              {
                !!level && (
                  <Note>
                    <strong>Note : </strong>
                    {`Showing only ${level?.display?.toLocaleLowerCase()} with activity.`}
                  </Note>
                )
              }
              {
                pageCount > 1 && (
                  <Pagination
                    pageCount={pageCount}
                    currentPage={page}
                    onPageChange={setPage}
                  />
                )
              }
            </PaginationContainer>
          )
        }
      </Body>
    </PerformanceMetricsContainer>
  );
};

export default PerformanceMetrics;
