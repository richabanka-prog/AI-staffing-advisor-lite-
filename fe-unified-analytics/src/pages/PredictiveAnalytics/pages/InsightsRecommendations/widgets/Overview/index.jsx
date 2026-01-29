import { useMemo } from "react";

import Title from "../../../../../../components/common/Title";
import Chart from "../../../../../../components/common/Chart";

import {
  Container,
  Header,
  Section,
  SectionHeader,
  Body,
  Footer,
  ChartContainer,
  LegendsContainer,
  Legend,
  Bullet,
  LegendText,
  Content,
} from "./styles";

// import WidgetEmptyState from "../../../../../../components/common/WidgetEmptyState";

import { getClientChart, getCostCenterChart } from "./helpers";
import EmptyStateWithSVG from "../../../../components/EmptyStateWithSVG";

const LEGENDS = [
  { label: "High priority", color: "#7681E8" },
  { label: "Medium priority", color: "#ADB4F1" },
  { label: "Low priority", color: "#D6D9F8" },
]

const Overview = ({ data, config, filters, onFilterChange }) => {
  const clientChart = useMemo(() => getClientChart(data, config, filters, onFilterChange), [JSON.stringify(data), filters, onFilterChange]);
  const costCenterChart = useMemo(() => getCostCenterChart(data, config, filters, onFilterChange), [JSON.stringify(data), filters, onFilterChange]);

  return (
    <Container>
      <Header>
        <Title text="Insight distribution across clients and cost centers" />
      </Header>
      <Content>
        <Section style={{ borderLeft: "none" }}>
          <SectionHeader>Clients</SectionHeader>
          <Body>
            {
              !!clientChart && (
                <ChartContainer>
                  <Chart options={clientChart} />
                </ChartContainer>
              )
            }
            {
              !clientChart && (
                <EmptyStateWithSVG />
              )
            }
          </Body>
        </Section>
        <Section style={{ borderLeft: "none", borderRight: "none" }}>
          <SectionHeader>Cost centers</SectionHeader>
          <Body>
            {
              !!costCenterChart && (
                <ChartContainer>
                  <Chart options={costCenterChart} />
                </ChartContainer>
              )
            }
            {
              !costCenterChart && (
                <EmptyStateWithSVG />
              )
            }
          </Body>
        </Section>
      </Content>
      <Footer>
        <LegendsContainer>
          {LEGENDS.map((legend, idx) => (
            <Legend key={idx}>
              <Bullet color={legend.color} />
              <LegendText>{legend.label}</LegendText>
            </Legend>
          ))}
        </LegendsContainer>
      </Footer>
    </Container>
  );
}

export default Overview;