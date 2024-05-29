import React, { useMemo } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HighchartsAccessibility from "highcharts/modules/accessibility";
import HighchartsSankey from "highcharts/modules/sankey";

import {
  JobCompensationContainer,
  HeaderContainer,
  EmptyContainer,
  Link,
  Text,
} from "./styles";
import {
  constructChartOptions,
  getCompensationData,
  JOBS,
  NO_SALARY_DATA,
  SALARY,
} from "./helpers";

import Title from "../../../components/common/Title";
import EmptyText from "../../../components/common/EmptyText";
import DetailedInsights from "../../../components/common/DetailedInsights";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import { DASHBOARD_MAP } from "../../../constants/AppConstants";

HighchartsAccessibility(Highcharts);
HighchartsSankey(Highcharts);

const JobCompensation = ({ data, config, onViewMore, uiConfig }) => {
  const totalJobsData = getCompensationData(data?.[0], JOBS);

  const isSalaryDataAvailable = useMemo(() => {
    if (!data || data.length === 0) {
      return false;
    }

    const jobCompensationData = data?.[0];
    const jobsWithSalaryData = getCompensationData(jobCompensationData, SALARY);

    if (jobsWithSalaryData === 0) {
      return false;
    }

    const jobsWithNoSalaryData = getCompensationData(
      jobCompensationData,
      NO_SALARY_DATA
    );
    return totalJobsData !== jobsWithNoSalaryData;
  }, [data, totalJobsData]);

  const chartOptions = useMemo(() => {
    if (!!data?.length) {
      if (!isSalaryDataAvailable || !data || data.length === 0) {
        return null;
      }
      const jobCompensationData = data?.[0];
      const options = constructChartOptions(jobCompensationData);
      return options;
    }
    return null;
  }, [data, isSalaryDataAvailable]);

  return (
    <JobCompensationContainer>
      <HeaderContainer>
        {!!config?.showTitle && <Title text={config.title} />}
        {!!config?.viewMore && !!chartOptions && !!data?.length && (
          <Link
            screenWidth={uiConfig?.width}
            onClick={() =>
              onViewMore(DASHBOARD_MAP?.jobCompensation?.dashboardKey, uiConfig)
            }
          >
            <DetailedInsights />
          </Link>
        )}
      </HeaderContainer>
      {totalJobsData === 0 && (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
      {!isSalaryDataAvailable && totalJobsData > 0 && (
        <EmptyContainer>
          <Text>
            Salary details are unavailable for all{" "}
            <span className="span">
              {formatNumberThousandSeparatedWithoutCurrency(
                getCompensationData(data[0], JOBS, "value")
              )}{" "}
              jobs
            </span>
          </Text>
        </EmptyContainer>
      )}
      {!!chartOptions && isSalaryDataAvailable && !!data?.length && (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
    </JobCompensationContainer>
  );
};

export default JobCompensation;
