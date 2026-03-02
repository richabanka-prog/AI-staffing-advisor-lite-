import React, { useCallback, useEffect, useMemo, useState } from "react";

import {
  PerformanceMetricsContainer,
  Header,
  TitleContainer,
  SubHeaderContainer,
  DownloadContainer,
  PaginationContainer,
  Body,
  TableContainer,
  ProjectedSpend,
  Pacing,
  Note,
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import SearchBox from "../../../components/common/SearchBox";
import Dropdown from "../../../components/common/Dropdown";
import Bullet from "../../../components/common/Bullet";
import Dimension from "./Dimension";
import PerformanceFilters from "./PerformanceFilters";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { COMMON_COLUMNS, parseMetricsData } from "./helpers";
import {
  DATE_OPTIONS,
  DEVICE_SIZES_PX,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../constants/AppConstants";
import { getCurrencyKey } from "../../../utils/helpers";
import Mixpanel from "../../../services/MixPanel";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import { calculateColumnSize } from "../../../helpers/commonHelper";
import Button from "../../../components/common/Button";

const FILTER_COLUMN_SIZE = 220;

const PerformanceMetrics = ({
  data,
  config,
  filters,
  onFilterChange,
  onGlobalFilterChange,
  onDownload,
}) => {
  const [level, setLevel] = useState(null);
  const [searchText, setSearchText] = useState("");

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
        if ((pacingNum > 70 && pacingNum <= 85) || (pacingNum > 100 && pacingNum <= 105))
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

  const filteredData = useMemo(() => data ?? [], [data]);

  const tableData = useMemo(() => {
    if (!!filteredData?.length && !!config && !!filters?.date && !!level) {
      let tData = [];
      const parsedData = parseMetricsData(filteredData, config, currencyKey);
      parsedData.forEach((entity, index) => {
        tData.push({
          id: JSON.stringify(entity),
          elements: [
            {
              id: 0,
              element: (
                <div className="Table__left-align Table__text" style={{display: "flex", paddingLeft: "1rem"}}>
                  <Bullet type={entity.status === "A" ? "success" : "info"} />
                </div>
              ),
            },
            {
              id: 1,
              element: getEntityElement(entity, index, filters),
            },
            {
              id: 2,
              element: <div className="Table__right-align Table__text">{entity.spend}</div>,
            },
            {
              id: 3,
              element: <div className="Table__right-align Table__text">{entity.budget}</div>,
            },
            {
              id: 4,
              element: (
                <div className="Table__right-align Table__text">{getProjectedSpend(entity)}</div>
              ),
            },
            ...(!!config?.showMediaSpend
              ? [
                  {
                    id: 12,
                    element: (
                      <div className="Table__right-align Table__text">{entity.mediaSpend}</div>
                    ),
                  },
                ]
              : []),
            ...(!!config?.showFiscalWeek
              ? [
                  {
                    id: 15,
                    element: (
                      <div className="Table__right-align Table__text">{entity.fiscalWeek}</div>
                    ),
                  },
                ]
              : []),
            {
              id: 5,
              element: <div className="Table__right-align Table__text">{entity.clicks}</div>,
            },
            ...(!config?.isAmazonDSP
              ? [
                  {
                    id: 6,
                    element: <div className="Table__right-align Table__text">{entity.cpc}</div>,
                  },
                ]
              : []),
            ...(!!config?.isAmazonDSP
              ? [
                  {
                    id: 7,
                    element: (
                      <div className="Table__right-align Table__text">{entity.applyStarts}</div>
                    ),
                  },
                ]
              : [
                  {
                    id: 7,
                    element: <div className="Table__right-align Table__text">{entity.applies}</div>,
                  },
                ]),
            ...(!!config?.isAmazonDSP
              ? [
                  {
                    id: 8,
                    element: <div className="Table__right-align Table__text">{entity.cpas}</div>,
                  },
                ]
              : [
                  {
                    id: 8,
                    element: <div className="Table__right-align Table__text">{entity.cpa}</div>,
                  },
                ]),
            ...(!config?.isAmazonDSP
              ? [
                  {
                    id: 13,
                    element: (
                      <div className="Table__right-align Table__text">{entity.targetCpa}</div>
                    ),
                  },
                ]
              : []),
            ...(!config?.isAmazonDSP
              ? [
                  {
                    id: 9,
                    element: (
                      <div className="Table__right-align Table__text">{entity.cta || "-"}</div>
                    ),
                  },
                ]
              : []),
            ...(!!config?.isAmazonDSP
              ? [
                  {
                    id: 15,
                    element: <div className="Table__right-align Table__text">{entity.ctas}</div>,
                  },
                ]
              : []),
            ...(!config?.isAmazonDSP
              ? [
                  {
                    id: 10,
                    element: <div className="Table__right-align Table__text">{entity.hires}</div>,
                  },
                ]
              : []),
            ...(!config?.isAmazonDSP
              ? [
                  {
                    id: 11,
                    element: <div className="Table__right-align Table__text">{entity.cph}</div>,
                  },
                ]
              : []),
          ],
        });
      });

      if (
        filters?.date?.includes("this month") ||
        DATE_OPTIONS.find((item) => item.key === "this month").getDateFilterString() ===
          filters?.date
      ) {
        return tData;
      }
      return tData.map((item) => ({
        id: item.id,
        elements: item.elements.filter((_, index) => index !== 2 && index !== 3),
      }));
    }
    return null;
  }, [filteredData, filters?.date, config, level]);

  const columnLabels = useMemo(() => {
    const firstColLabel = level?.display ?? "Entity";
    let cols = ["Status", firstColLabel, ...COMMON_COLUMNS]
      .filter(item => item === "media spend" ? !!config?.showMediaSpend : true)
      .filter(item => ["CPC", "Target CPA", "CPH", "hires", "CTA %"].includes(item) ? !config?.isAmazonDSP : true)
      .filter(item => item === "CTAS %" ? !!config?.isAmazonDSP : true)
      .map(item => item === "hires" ? (!!config?.showMediaSpend ? "D1S" : item) : item)
      .map(item => item === "applies" ? (!!config?.showMediaSpend ? "COE" : item) : item)
      .map(item => item === "CPA" ? (!!config?.isAmazonDSP ? "CPAS" : item) : item)
      .map(item => item === "applies" ? (!!config?.isAmazonDSP ? "Apply starts" : item) : item);
    if (
      filters?.date?.includes("this month") ||
      DATE_OPTIONS.find((item) => item.key === "this month")?.getDateFilterString() === filters?.date
    ) {
      return cols;
    }
    return cols.filter((_, index) => index !== 2 && index !== 3);
  }, [level, filters?.date, config]);

  const columns = useMemo(() => {
    if (!level?.display) return [];
    let cols = ["Status" , level?.display ?? "Entity", ...COMMON_COLUMNS]
      .filter(item => item === "media spend" ? !!config?.showMediaSpend : true)
      .filter(item => ["CPC", "Target CPA", "CPH", "hires", "CTA %"].includes(item) ? !config?.isAmazonDSP : true)
      .filter(item => item === "CTAS %" ? !!config?.isAmazonDSP : true)
      .map(item => item === "hires" ? (!!config?.showMediaSpend ? "D1S" : item) : item)
      .map(item => item === "applies" ? (!!config?.showMediaSpend ? "COE" : item) : item)
      .map(item => item === "CPA" ? (!!config?.isAmazonDSP ? "CPAS" : item) : item)
      .map(item => item === "applies" ? (!!config?.isAmazonDSP ? "Apply starts" : item) : item)
    if (
      filters?.date?.includes("this month") ||
      DATE_OPTIONS.find((item) => item.key === "this month").getDateFilterString() === filters?.date
    ) {
      return cols.map((item, index) => {
        const align = index === 0 || index === 1 ? "left" : "right";
        return (
          <div key={index} className={`Table__${align}-align Table__title`}>{item}</div>
        );
      });
    }
    return cols
      .filter((_, index) => index !== 2 && index !== 3)
      .map((item, index) => {
        const align = index === 0 || index === 1 ? "left" : "right";
        return (
          <div key={index} className={`Table__${align}-align Table__title`}>{item}</div>
        );
      });
  }, [level, filters, level, config]);

  const dataTableColumns = useMemo(() => {
    if (!columns?.length) return [];
    return columns.map((headerContent, index) => {
      const label = columnLabels[index];
      const size =
        index === 1
          ? FILTER_COLUMN_SIZE
          : calculateColumnSize(typeof label === "string" ? label : "");
      const align = index === 0 || index === 1 ? "left" : "right";
      return {
        id: `col-${index}`,
        header: () => headerContent,
        cell: ({ row }) => row.original.elements?.[index]?.element ?? null,
        align,
        size,
        minSize: size,
        ...(index === 0 && {
          accessorFn: (row) => {
            try {
              const entity = JSON.parse(row.id);
              return entity?.name ?? "";
            } catch {
              return "";
            }
          },
        }),
      };
    });
  }, [columns, columnLabels]);

  useEffect(() => {
    if (!!filters?.level && !!config?.levelOptions)
      setLevel(config.levelOptions.find((item) => item.key === filters.level));
  }, [filters, config?.levelOptions]);

  return (
    <PerformanceMetricsContainer>
      <Header>
        <TitleContainer>
          <div style={{display: "flex", alignItems: "center", gap: "0.8rem"}}>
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
              style={{ zIndex: 5 }}
            />
          </div>
          <PerformanceFilters
            options={config?.sortOptions}
            selected={filters?.sort}
            onChange={onSortFilterChange}
          />
        </TitleContainer>
        <SubHeaderContainer>
          <SearchBox
            placeholder={`Search by ${level?.display?.toLowerCase() ?? "entity"}`}
            value={searchText}
            autoFocus={false}
            clearIcon={true}
            onChange={setSearchText}
            searchBoxContainerStyle={{ padding: "0.3rem 1rem", width: "30%" }}
          />
          <Button
            icon="download-dark"
            onClick={onDownload}
            style={{ cursor: "pointer", border: "none", boxShadow: "none", padding: "0" }}
          />
        </SubHeaderContainer>
      </Header>
      <Body>
        <TableContainer>
          <DataTable
            data={tableData ?? []}
            columns={dataTableColumns}
            searchText={searchText}
            enableInfiniteScroll={true}
            enableResizing={true}
            sortingEnabled={false}
            tableAdditionalWidth={0}
          />
        </TableContainer>
        {
          !!tableData?.length && (
            <PaginationContainer>
              {
                !!level && (
                  <Note>
                    <strong>Note : </strong>
                    {`Showing only ${level?.display?.toLocaleLowerCase()} with activity. ${data.length} rows shown`}
                  </Note>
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
