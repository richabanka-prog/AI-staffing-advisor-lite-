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
} from "./styles";
import { constructChartOptions } from "./helpers";

import Title from "../../components/common/Title";
import EmptyText from "../../components/common/EmptyText";
import { onViewMore } from "../../Filters";
import DetailedInsights from "../../components/common/DetailedInsights";

HighchartsAccessibility(Highcharts);
HighchartsSankey(Highcharts);

const JobCompensation = ({ data, config }) => {
  const chartOptions = useMemo(() => {
    if (!!data?.length) {
      const jobCompensationData = data[0];
      const options = constructChartOptions(jobCompensationData);
      return options;
    }
    return null;
  }, [data]);

  return (
    <JobCompensationContainer>
      <HeaderContainer>
        {!!config?.showTitle && <Title text={config.title} />}{" "}
        {!!config?.viewMore && !!chartOptions && !!data?.length && (
          <Link onClick={() => onViewMore("jobCompensation")}>
            <DetailedInsights />
          </Link>
        )}
      </HeaderContainer>
      {!chartOptions && (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
      {!!chartOptions && (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
    </JobCompensationContainer>
  );
};

export default JobCompensation;
