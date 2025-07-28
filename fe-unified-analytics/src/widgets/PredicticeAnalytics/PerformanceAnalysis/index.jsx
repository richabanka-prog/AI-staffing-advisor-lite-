import { useMemo, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import {
  PerformanceAnalysisContainer,
  Header,
  Body,
  ChartContainer,
  TitleContainer,
  LegendsContainer,
  LegendItem,
  Bullet,
  LegendLabel,
} from './styles';

import Title from '../../../components/common/Title';
import Dropdown from '../../../components/common/Dropdown';
import ChartTooltip from '../../../components/common/ChartTooltip';
import Chart from '../../../components/common/Chart';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const LEGENDS = [
  { label: "Very high risk", color: "#FB5C5B", key: "VERY_HIGH_RISK" },
  { label: "High risk", color: "#FC8170", key: "HIGH_RISK" },
  { label: "Medium risk", color: "#FFBF94", key: "MEDIUM_RISK" },
  { label: "Low risk", color: "#A6F0AC", key: "LOW_RISK" },
  { label: "Very low risk", color: "#85CB8B", key: "VERY_LOW_RISK" },
]

const PerformanceAnalysis = ({ data }) => {
  const [selectedDimension, setSelectedDimension] = useState({ key: "REGION", display: "Region" });

  const categories = useMemo(() => {
    return [...new Set(data.map(item => item[selectedDimension.key]))]
  }, [data, selectedDimension])

  const grouped = useMemo(() => {
    return categories.reduce((acc, category) => {
      const itemsInCategory = data.filter(item => item[selectedDimension.key] === category)
      acc[category] = itemsInCategory
      return acc
    }, {})
  }, [data, selectedDimension])

  const series = useMemo(() => {
    const sortedByLength = Object.entries(grouped).sort((a, b) => b[1].length - a[1].length)
    const series = LEGENDS.map((legend, index) => {
      const name = legend.label
      const data = categories.map(category => {
        const itemsInCategory = grouped[category]
        const avgTimeToFill = itemsInCategory.reduce((acc, item) => acc + parseFloat(item.NEXT_HIRE_TIME_TO_FILL_PREDICTED), 0) / itemsInCategory.length
        const fillProbability = itemsInCategory.reduce((acc, item) => acc + (parseFloat(item.NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED) * 100), 0) / itemsInCategory.length
        const avgRiskScore = itemsInCategory.reduce((acc, item) => acc + (parseFloat(item.DIFFICULTY_SCORE) * 100), 0) / itemsInCategory.length
        const label = (() => {
          if (avgRiskScore > 80) {
            return "Very high risk"
          } else if (avgRiskScore > 60) {
            return "High risk"
          } else if (avgRiskScore > 40) {
            return "Medium risk"
          } else if (avgRiskScore > 20) {
            return "Low risk"
          } else {
            return "Very low risk"
          }
        })()
        const color = LEGENDS.find(l => l.label === label).color
        const radius = (() => {
          const sortedIndex = sortedByLength.findIndex(item => item[0] === category)
          const count = sortedByLength.length
          if (sortedIndex === 0) {
            return 0.5
          }
          return sortedIndex * 0.5
        })()
        return { x: avgTimeToFill, y: fillProbability, name: category, color, marker: { radius: 8 } }
      })
      return { name, data, marker: { symbol: 'circle' } }
    })

    return series;
  }, [data, selectedDimension, grouped, categories])

  const chartOptions = useMemo(() => {
    return {
      chart: {
        type: 'scatter',
        height: 300,
      },
      title: {
        text: ''
      },
      xAxis: {
        title: {
          text: "Time to fill (days)"
        }
      },
      yAxis: {
        title: {
          text: "Fill probability (%)"
        }
      },
      tooltip: {
        useHTML: true,
        backgroundColor: "rgba(31, 31, 31, 0.9)",
        shared: true,
        formatter: function () {
          const entry = grouped[this.key]
          return renderToStaticMarkup(
            <ChartTooltip
              title={this.key}
              label={"Total jobs"}
              value={entry.length}
            />
          );
        },
      },
      plotOptions: {
        scatter: {
          marker: {
            radius: 2.5,
            symbol: 'circle',
            states: {
              hover: {
                enabled: true,
                lineColor: 'rgb(100,100,100)'
              }
            }
          },
          states: {
            inactive: {
              enabled: false
            }
          },
          jitter: {
            x: 0.005
          }
        }
      },
      series,
      legend: {
        enabled: false
      },
      credits: {
        enabled: false
      },
    }
  }, [series])

  return (
    <PerformanceAnalysisContainer>
      <Header>
        <TitleContainer>
          <Title text="Performance analysis by" />
          <Dropdown
            idKey="display"
            valueKey="display"
            options={[
              { key: "REGION", display: "Region" },
              { key: "COST_CENTER", display: "Cost center" },
              { key: "BRANCH_NAME", display: "Branch" },
            ]}
            selected={selectedDimension}
            onChange={setSelectedDimension}
            customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
          />
        </TitleContainer>
        <LegendsContainer>
          {
            LEGENDS.map(legend => (
              <LegendItem key={legend.key}>
                <Bullet color={legend.color} />
                <LegendLabel>{legend.label}</LegendLabel>
              </LegendItem>
            ))
          }
        </LegendsContainer>
      </Header>
      <Body>
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
      </Body>
    </PerformanceAnalysisContainer>
  );
}

export default PerformanceAnalysis;