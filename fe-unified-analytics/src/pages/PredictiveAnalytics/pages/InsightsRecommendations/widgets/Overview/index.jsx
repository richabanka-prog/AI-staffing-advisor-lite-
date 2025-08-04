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

import { getClientChart, getCostCenterChart } from "./helpers";

const LEGENDS = [
  { label: "High priority", color: "#EF9A9A" },
  { label: "Medium priority", color: "#FFC296" },
  { label: "Low priority", color: "#C5E08C" },
]

const Overview = ({ data, config, onFilterChange }) => {
  const clientChart = useMemo(() => getClientChart(data, config, onFilterChange), [JSON.stringify(data)]);
  const costCenterChart = useMemo(() => getCostCenterChart(data, config, onFilterChange), [JSON.stringify(data)]);

  return (
    <Container>
      <Header>
        <Title text="Insight distribution across clients and cost centers" />
      </Header>
      <Content>
        <Section>
          <SectionHeader>Clients</SectionHeader>
          <Body>
            <ChartContainer>
              <Chart options={clientChart} />
            </ChartContainer>
          </Body>
        </Section>
        <Section>
          <SectionHeader>Cost centers</SectionHeader>
          <Body>
            <ChartContainer>
              <Chart options={costCenterChart} />
            </ChartContainer>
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