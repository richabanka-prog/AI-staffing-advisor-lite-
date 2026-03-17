import React, { useEffect, useMemo, useState, useRef } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  ApplicantOverviewContainer,
  Header,
  TitleContainer,
  ContentContainer,
  MapContainer,
  TableContainer,
  TableWrapper,
  EmptyContainer
} from "./styles";

import { getColumns } from "./helpers";
import { constructDemographicChart } from "../../../../common/GeographicDistributionWidget/helpers";

import Title from "../../../../../components/common/Title";
import Dropdown from "../../../../../components/common/Dropdown";
import Loader from "../../../../../components/common/Loader";
import DataTable from "../../../../../components/common/DataTable";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../../../components/common/WidgetDownload";

const DROPDOWN_STYLE = {
  minWidth: "8rem"
};

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
  zIndex: 3,
  minWidth: "8rem"
};

const METRIC_TYPES_FOR_MAP = ["number"];

const ApplicantOverviewWidget = ({
  data,
  config,
  onDownload,
}) => {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [chartOptions, setChartOptions] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef(null);

  const countriesList = useMemo(() => {
    return config?.mapConfig?.countries || [];
  }, [config?.mapConfig?.countries]);

  const metricOptions = useMemo(() => {
    const tableColumns = config?.tableConfig?.columns || [];
    return tableColumns
      .filter(col => METRIC_TYPES_FOR_MAP.includes(col.type))
      .map(col => ({
        key: col.key,
        display: col.title
      }));
  }, [config?.tableConfig?.columns]);

  const columns = useMemo(() => {
    return getColumns(config?.tableConfig, data);
  }, [config?.tableConfig, data]);

  useEffect(() => {
    if (countriesList?.length && !selectedCountry) {
      setSelectedCountry(countriesList[0]);
    }
  }, [countriesList, selectedCountry]);

  useEffect(() => {
    if (metricOptions?.length && !selectedMetric) {
      setSelectedMetric(metricOptions[0]);
    }
  }, [metricOptions, selectedMetric]);

  useEffect(() => {
    const buildChart = async () => {
      if (!data?.length || !config?.mapConfig || !selectedCountry || !selectedMetric) {
        return;
      }

      try {
        setIsLoading(true);
        const chartConfig = {
          ...config.mapConfig,
          countryKey: config.mapConfig.countryKey,
          stateKey: config.mapConfig.stateKey,
          hcKey: config.mapConfig.hcKey
        };

        const filter = { key: selectedMetric.key, display: selectedMetric.display };

        const res = await constructDemographicChart({
          data,
          config: chartConfig,
          selection: {
            metric: filter,
            country: selectedCountry,
          },
          containerWidth: containerRef.current?.clientWidth || 400
        });

        setChartOptions(res);
        setIsLoading(false);
      } catch (e) {
        console.error("Error constructing chart:", e);
        setIsLoading(false);
        setChartOptions(null);
      }
    };

    setChartOptions(null);
    buildChart();
  }, [data, config?.mapConfig, selectedCountry, selectedMetric]);

  const onCountryChange = (option) => {
    setSelectedCountry(option);
  };

  const onMetricChange = (option) => {
    setSelectedMetric(option);
  };

  if (!data?.length) {
    return (
      <ApplicantOverviewContainer>
        <WidgetEmptyState />
      </ApplicantOverviewContainer>
    );
  }

  return (
    <ApplicantOverviewContainer ref={containerRef}>
      <Header>
        <TitleContainer>
          {config?.showTitle && (
            <Title text={config?.title || "Applicants overview by"} />
          )}
          {/* {metricOptions?.length > 0 && (
            <Dropdown
              idKey="key"
              valueKey="display"
              options={metricOptions}
              selected={selectedMetric}
              onChange={onMetricChange}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              dropdownButtonStyle={DROPDOWN_STYLE}
            />
          )} */}
          {countriesList?.length > 0 && (
            <Dropdown
              idKey="key"
              valueKey="display"
              options={countriesList}
              selected={selectedCountry}
              onChange={onCountryChange}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              dropdownButtonStyle={DROPDOWN_STYLE}
            />
          )}
        </TitleContainer>
        {!!onDownload && <WidgetDownload onDownload={onDownload} />}
      </Header>

      <ContentContainer>
        <MapContainer>
          {isLoading && (
            <EmptyContainer>
              <Loader />
            </EmptyContainer>
          )}
          {!isLoading && chartOptions && (
            <HighchartsReact
              highcharts={Highcharts}
              options={chartOptions}
              constructorType={"mapChart"}
              key="applicantMapChart"
            />
          )}
          {!isLoading && !chartOptions && (
            <EmptyContainer>
              <WidgetEmptyState />
            </EmptyContainer>
          )}
        </MapContainer>

        <TableContainer>
          {columns?.length > 0 && data?.length > 0 ? (
            <TableWrapper>
              <DataTable
                data={data?.filter(item => !!item?.[config?.mapConfig?.stateKey])}
                columns={columns}
                headerOptionsEnabled={false}
                isLoading={false}
                tableAdditionalWidth={50}
              />
            </TableWrapper>
          ) : (
            <WidgetEmptyState />
          )}
        </TableContainer>
      </ContentContainer>
    </ApplicantOverviewContainer>
  );
};

export default ApplicantOverviewWidget;
