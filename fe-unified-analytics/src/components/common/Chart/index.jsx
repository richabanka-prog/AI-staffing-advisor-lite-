import React from 'react';
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import Heat from "highcharts/modules/heatmap";
import HSMap from "highcharts/modules/map";
import HighchartsSankey from "highcharts/modules/sankey";
import variablePie from "highcharts/modules/variable-pie";

Heat(Highcharts);
HSMap(Highcharts);
HighchartsSankey(Highcharts);
variablePie(Highcharts);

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
