import React from 'react';
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HC_rounded from "highcharts-rounded-corners";

HC_rounded(Highcharts);

const Chart = ({
  options,
}) => {
  if (!options) return null

  return (
    <HighchartsReact highcharts={Highcharts} options={options} immutable />
  );
}

export default Chart;
