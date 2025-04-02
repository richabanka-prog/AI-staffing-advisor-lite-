import React from 'react';
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
// import HC_rounded from "highcharts-rounded-corners";
import Heat from "highcharts/modules/heatmap";
import HSMap from "highcharts/modules/map";

// HC_rounded(Highcharts);
Heat(Highcharts);
HSMap(Highcharts);

const Chart = ({
  options,
  ...props
}) => {
  if (!options) return null

  return (
    <HighchartsReact highcharts={Highcharts} options={options} immutable {...props} />
  );
}

export default Chart;
