import React, { useMemo } from "react";

import {
  JobCompensationContainer,
  Header,
  Body,
  Footer,
  DetailedInsightsContainer,
  TextContainer,
} from "./styles";
import {
  constructChartOptions,
  getCompensationData,
} from "./helpers";

import Title from "../../../components/common/Title";
import DetailedInsights from "../../../components/common/DetailedInsights";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Chart from "../../../components/common/Chart";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import { DASHBOARD_MAP } from "../../../constants/AppConstants";

const JobCompensation = ({
  data,
  config,
  filters,
  uiConfig,
  onDetailedInisights,
  onDownload
}) => {
  const totalJobsData = getCompensationData(data?.[0], config?.jobCountKey);

  const isSalaryDataAvailable = useMemo(() => {
    if (!data || data.length === 0) {
      return false;
    }

    const jobCompensationData = data?.[0];
    const jobsWithSalaryData = getCompensationData(jobCompensationData, config?.jobWithSalaryKey);

    if (jobsWithSalaryData === 0) {
      return false;
    }

    const jobsWithNoSalaryData = getCompensationData(jobCompensationData, config?.jobWithoutSalaryKey);

    return totalJobsData !== jobsWithNoSalaryData;
  }, [data, totalJobsData]);

  const chartOptions = useMemo(() => {
    if (!!data?.length) {
      if (!isSalaryDataAvailable || !data || data.length === 0) {
        return null;
      }
      const jobCompensationData = data?.[0];
      const options = constructChartOptions(jobCompensationData, config, uiConfig);
      return options;
    }
    return null;
  }, [data, isSalaryDataAvailable]);

  return (
    <JobCompensationContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config.title} />
        }
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body isEmpty={!isSalaryDataAvailable && totalJobsData > 0}>
        {
          !totalJobsData && <WidgetEmptyState />
        }
        {
          (!isSalaryDataAvailable && totalJobsData > 0) && (
            <TextContainer>
              Salary details are unavailable for all &nbsp;
              <span className="span">
                {formatNumberThousandSeparatedWithoutCurrency(totalJobsData)}
                &nbsp;jobs
              </span>
            </TextContainer>
          )}
        {
          !!chartOptions && isSalaryDataAvailable && !!data?.length && (
            <Chart options={chartOptions} />
          )
        }
      </Body>
      <Footer>
        {
          (!!config?.viewMore && !!chartOptions && !!data?.length) && (
            <DetailedInsightsContainer
              screenWidth={uiConfig?.width}
              onClick={() =>
                onDetailedInisights(DASHBOARD_MAP?.jobCompensation?.dashboardKey, uiConfig)
              }
            >
              <DetailedInsights />
            </DetailedInsightsContainer>
          )
        }
      </Footer>
    </JobCompensationContainer>
  );
};

export default JobCompensation;
