import { renderToStaticMarkup } from "react-dom/server";

import Chart from "../../../../../../../components/common/Chart";
import ChartTooltip from "../../../../../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../../../../utils/helpers";
import { FunnelContainer } from "./styles";

const PARTIAL_DATA_COLORS = ["#525DC2", "#649EF5", "#59CEE0", "#85CB8B"];
const COMPLETE_DATA_COLORS = [
  "#525DC2",
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#85CB8B",
  "#C5E08C",
];

const Funnel = ({ data, source }) => {
  const chartOptions = {
    "chart": {
      "height": 120,
      width: 100,
      "margin": 0
    },
    "title": {
      "text": ""
    },
    "xAxis": {
      "visible": false,
      "legend": {
        "enabled": false
      }
    },
    "yAxis": {
      "visible": false,
      // "min": -7641.25,
      "legend": {
        "enabled": false
      },
      "type": "linear"
    },
    "legend": {
      "enabled": false
    },
    tooltip: {
      useHTML: true,
      followPointer: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.key}
            label={formatNumberThousandSeparatedWithoutCurrency(this.y === 0.02 ? 0 : this.y)}
          />
        );
      },
    },
    "credits": {
      "enabled": false
    },
    "plotOptions": {
      "areaspline": {
        "marker": {
          "enabled": false
        }
      }
    },
    "series": [
      {
        "type": "areaspline",
        "data": [
          ...(source === "Sponsored" ? [
            {
              "y": parseInt(data.JOVEO_CLICKS) || 0,
              "name": "Clicks"
            }
          ] : []),
          ...(source === "Sponsored" ? [
            {
              "y": parseInt(data.JOVEO_APPLIES) || 0,
              "name": "Applies"
            }
          ] : []),
          // {
          //   "y": parseInt(data.JOVEO_CLICKS) || 0,
          //   "name": "Clicks"
          // },
          // {
          //   "y": parseInt(data.JOVEO_APPLIES) || 0,
          //   "name": "Applies"
          // },
          {
            "y": parseInt(data.SOURCED_COUNT) || 0,
            "name": "Sourced"
          },
          {
            "y": parseInt(data.SUBMISSION_COUNT) || 0,
            "name": "Submissions"
          },
          {
            "y": parseInt(data.SCREENING_COUNT) || 0,
            "name": "Screening"
          },
          {
            "y": parseInt(data.INTERVIEW_COUNT) || 0,
            "name": "Interviews"
          },
          {
            "y": parseInt(data.ONBOARDING_COUNT) || 0,
            "name": "Hires"
          }
        ],
        "zoneAxis": "x",
        "zones": [
          {
            "value": 1,
            "color": "#525DC2"
          },
          {
            "value": 2,
            "color": "#649EF5"
          },
          {
            "value": 3,
            "color": "#59CEE0"
          },
          {
            "value": 4,
            "color": "#85CB8B"
          }
        ],
        "states": {
          "inactive": {
            "opacity": 1
          }
        }
      }
    ]
  }

  return (
    <FunnelContainer>
      <Chart options={chartOptions} />
    </FunnelContainer>
  );
}

export default Funnel;
