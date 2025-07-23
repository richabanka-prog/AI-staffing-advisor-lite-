import React, { useState, useMemo, useEffect } from 'react';
import format from 'date-fns/format';

import {
  Container,
  Header,
  TabsRow,
  Tab,
  CardList,
  Card,
  CardIcon,
  CardContent,
  CardTitle,
  CardDescription,
  CardTag,
  FiltersContainer,
  RightContainer,
  InfoContainer,
} from './styles';

import Icon from '../../../../components/common/Icon';
import Title from '../../../../components/common/Title';
import Switch from '../../../../components/common/Switch';
import Dropdown from '../../../../components/common/Dropdown';
import AdvancedFilters from '../../components/AdvancedFilters';

import data from "../../insights_and_recommendations_v2.json";
import clientsData from "../../client_health_status.csv";
import costCentresData from "../../cost_center_health_status.csv";

import { getAdvancedFilterOptions } from "./helpers";
import { INSIGHT_TAG_MAP, PRIORITY_COLOR_MAP } from '../../constants';
import Overview from './widgets/Overview';

const ICON_MAP = {
  "Critical": "critical",
  "Conversion drop": "trend-down-yellow",
  "Quick wins": "check-circle",
  "Proactive": "proactive",
}

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const InsightsRecommendations = ({
  insight,
  onDetailedInsights
}) => {
  const [selectedTab, setSelectedTab] = useState('All');
  const [advancedFilters, setAdvancedFilters] = useState([]);
  const [selectedMetric, setSelectedMetric] = useState({ key: "client", display: "Client" });
  const [sortOnPriority, setSortOnPriority] = useState(false);

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions(selectedMetric.key)
  }, [selectedMetric.key])

  const tabs = useMemo(() => {
    const all = {
      label: "All",
      key: "All",
      count: data.length
    }
    const others = []
    data.forEach(insight => {
      const tag = insight.tags
      if (!others.some(other => other.label === tag)) {
        others.push({ label: tag, key: tag, count: 1 })
      } else {
        others.find(other => other.label === tag).count++
      }
    })
    return [all, ...others]
  }, [data])

  const filteredInsights = useMemo(() => {
    if (selectedTab === "All") return data
    return data.filter(insight => insight.tags.includes(selectedTab))
  }, [data, selectedTab])

  useEffect(() => {
    if (insight) {
      console.log({ insight })
      setSelectedTab(insight.tag)
    }
  }, [insight])

  console.log({ data })

  return (
    <Container>
      <Overview data={data} />
      <Header>
        <FiltersContainer>
          <AdvancedFilters
            filters={advancedFilterOptions}
            insightsData={data}
            clientsData={clientsData}
            costCentresData={costCentresData}
            className="PredictiveAnalyticsFilters"
            disabled={false}
            value={advancedFilters}
            fetchSuggestionsFromParent={false}
            onChange={setAdvancedFilters}
          />
          <RightContainer>
            <Dropdown
              idKey="display"
              valueKey="display"
              options={[
                { key: "client", display: "Client", },
                { key: "cost center", display: "Cost centre", }
              ]}
              selected={selectedMetric}
              onChange={(option) => setSelectedMetric(option)}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              displayFormatter={(value) => <div style={{ display: "flex", alignItems: "center", gap: "4px", background: "#E8EAF6", padding: "4px 8px", borderRadius: "12px", color: "#303F9F" }}>View by : {value}</div>}
              dropdownButtonStyle={{
                background: "#E8EAF6",
                color: "#303F9F",
                // borderRadius: "12px",
                padding: "4px 8px",
                fontSize: "14px",
              }}
            />
            <Switch
              value={sortOnPriority}
              label="Sort on priority"
              onChange={() => setSortOnPriority(!sortOnPriority)}
            />
          </RightContainer>
        </FiltersContainer>
        <TabsRow>
          {tabs.map(tab => (
            <Tab
              key={tab.key}
              selected={selectedTab === tab.key}
              onClick={() => setSelectedTab(tab.key)}
            >
              {INSIGHT_TAG_MAP[tab.label]?.label || tab.label}
              {` (${tab.count})`}
            </Tab>
          ))}
        </TabsRow>
      </Header>
      <CardList>
        {filteredInsights.map((insight, idx) => (
          <Card key={idx}>
            <CardIcon bgColor={INSIGHT_TAG_MAP[insight.tags]?.bgColor}>
              <Icon name={INSIGHT_TAG_MAP[insight.tags]?.icon || ICON_MAP[insight.tags]} />
            </CardIcon>
            <CardContent onClick={() => onDetailedInsights(insight)}>
              <CardTitle>{insight.title}</CardTitle>
              <CardDescription>{insight.description}</CardDescription>
              <InfoContainer>
                <CardDescription style={{ color: "#718096", fontSize: "12px" }}>{format(new Date(insight.created_at), "PP")}</CardDescription>
                <CardTag
                  bgColor="#E2E8F0"
                  color="#3D4759"
                >{INSIGHT_TAG_MAP[insight.tags]?.label || insight.tags}</CardTag>
              </InfoContainer>
            </CardContent>
            <RightContainer>
              <CardTag
                // style={{ alignSelf: "flex-end" }}
                bgColor={PRIORITY_COLOR_MAP[insight.priority]?.bgColor}
                color={PRIORITY_COLOR_MAP[insight.priority]?.color}
              >{PRIORITY_COLOR_MAP[insight.priority]?.label || insight.priority}</CardTag>
              <Icon name="arrow-right" style={{ alignSelf: "flex-start" }} />
            </RightContainer>
          </Card>
        ))}
      </CardList>
    </Container>
  );
};

export default InsightsRecommendations;
