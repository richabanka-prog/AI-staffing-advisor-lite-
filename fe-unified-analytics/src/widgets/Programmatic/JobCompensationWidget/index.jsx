import React, { useMemo } from "react";

import {
  JobCompensationContainer,
  Header,
  Body,
  Footer,
  DetailedInsightsContainer,
  Text,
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
  onViewMore,
  uiConfig,
  onDownload
}) => {
  const totalJobsData = getCompensationData(data?.[0], config?.jobCountTargetKey, config?.jobCountValueKey);

  const isSalaryDataAvailable = useMemo(() => {
    if (!data || data.length === 0) {
      return false;
    }

    const jobCompensationData = data?.[0];
    const jobsWithSalaryData = getCompensationData(jobCompensationData, config?.jobWithSalaryTargetKey, config?.jobWithSalaryValueKey);

    if (jobsWithSalaryData === 0) {
      return false;
    }

    const jobsWithNoSalaryData = getCompensationData(
      jobCompensationData,
      config?.jobWithoutSalaryTargetKey,
      config?.jobWithoutSalaryValueKey
    );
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
      <Body>
        {
          !totalJobsData && <WidgetEmptyState />
        }
        {
          (!isSalaryDataAvailable && totalJobsData > 0) && (
            <Text>
              Salary details are unavailable for all{" "}
              <span className="span">
                {
                  formatNumberThousandSeparatedWithoutCurrency(
                    getCompensationData(data[0], config?.jobCountTargetKey, config?.jobCountValueKey)
                  )
                }
                {" "}jobs
              </span>
            </Text>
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
                onViewMore(DASHBOARD_MAP?.jobCompensation?.dashboardKey, uiConfig)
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
