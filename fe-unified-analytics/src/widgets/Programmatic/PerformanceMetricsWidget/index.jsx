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
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const PerformanceMetrics = ({
  data,
  config,
  filters,
  onTriggerLocalFilter,
  onGlobalFilterChange,
  uiConfig,
  onDownload
}) => {
  const [level, setLevel] = useState(null);
  const [page, setPage] = useState(1);

  const currencyKey = getCurrencyKey(data);

  const onSortFilterChange = (option) => {
    onTrackMixPanelEvent("Performance Breakdown Widget Action", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Screen name": config?.screenName || "Programmatic Analytics",
      "Option Selected": option,
      "Level Selected": level?.display,
    });
    if (onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.sortFilterKey,
        value: option?.key,
      });
    }
  };

  const handleLevelChange = (option) => {
    onTrackMixPanelEvent("Performance Breakdown Widget Action", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Screen name": config?.screenName || "Programmatic Analytics",
      "Option Selected": filters?.sort,
      "Level Selected": option?.display,
    });
    if (onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.levelFilterKey,
        value: option.key,
      });
    }
  };

  const getCampaignElement = (data, index, filters) => {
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
    if (!!filteredData?.length && !!config) {
      let tData = [];
      const parsedData = parseMetricsData(filteredData, config, currencyKey);
      parsedData.forEach((campaign, index) => {
        tData.push({
          id: JSON.stringify(campaign),
          elements: [
            {
              id: 1,
              element: getCampaignElement(campaign, index, filters),
            },
            {
              id: 2,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.spend}
                </div>
              ),
            },
            {
              id: 3,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.budget}
                </div>
              ),
            },
            {
              id: 4,
              element: (
                <div className="Table__right-align Table__text">
                  {getProjectedSpend(campaign)}
                </div>
              ),
            },
            ...(!!config?.showMediaSpend ? ([{
              id: 12,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.mediaSpend}
                </div>
              ),
            }]) : []),
            ...(!!config?.showFiscalWeek ? ([{
              id: 15,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.fiscalWeek}
                </div>
              ),
            }]) : []),
            {
              id: 5,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.clicks}
                </div>
              ),
            },
            ...(!config?.isAmazonDSP ? ([{
              id: 6,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.cpc}
                </div>
              ),
            }]) : []),
            ...(!!config?.isAmazonDSP ? ([{
              id: 7,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.applyStarts}
                </div>
              ),
            }]) : ([{
              id: 7,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.applies}
                </div>
              ),
            }])),
            ...(!!config?.isAmazonDSP ? ([{
              id: 8,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.cpas}
                </div>
              ),
            }]) : ([{
              id: 8,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.cpa}
                </div>
              ),
            }])),
            ...(!config?.isAmazonDSP ? ([{
              id: 13,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.targetCpa}
                </div>
              ),
            }]) : []),
            ...(!config?.isAmazonDSP ? ([{
              id: 9,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.cta || "-"}
                </div>
              ),
            }]) : []),
            ...(!!config?.isAmazonDSP ? ([{
              id: 15,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.ctas}
                </div>
              ),
            }]) : []),
            ...(!config?.isAmazonDSP ? ([{
              id: 10,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.hires}
                </div>
              ),
            }]) : []),
            ...(!config?.isAmazonDSP ? ([{
              id: 11,
              element: (
                <div className="Table__right-align Table__text">
                  {campaign.cph}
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
  }, [filteredData, filters, config, level]);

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
              <Note>
                <strong>Note : </strong>
                {`Showing only ${level?.display?.toLocaleLowerCase()} with activity.`}
              </Note>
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
