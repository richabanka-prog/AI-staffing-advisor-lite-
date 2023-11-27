import React, { useMemo } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HighchartsAccessibility from "highcharts/modules/accessibility";
import HighchartsSankey from "highcharts/modules/sankey";
import Smartlook from 'smartlook-client'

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
} from "./helpers";

import Title from "../../components/common/Title";
import EmptyText from "../../components/common/EmptyText";
import DetailedInsights from "../../components/common/DetailedInsights";

HighchartsAccessibility(Highcharts);
HighchartsSankey(Highcharts);

Smartlook.init('325d1b57ffc83b274b1cba339d4060d2190b41a2')

const JobCompensation = ({ data, config, onViewMore }) => {
  const totalJobsData = getCompensationData(data?.[0], JOBS);

  const isSalaryDataAvailable = useMemo(() => {
    if (!data || data.length === 0) {
      return false;
    }

    const jobCompensationData = data?.[0];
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
            onClick={() =>
              onViewMore({
                route: config?.viewMoreLink,
                title: 'Job Compensation',
              })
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
              {getCompensationData(data[0], JOBS, "rendered")} jobs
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
