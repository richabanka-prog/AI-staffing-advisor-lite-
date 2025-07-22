import { useState } from "react";
import {
  DetailedInsightsContainer,
  Header,
  TitleContainer,
  IconContainer,
  TitleSubtitle,
  Title,
  Subtitle,
  TabsContainer,
  Tab,
} from "./styles";

// import Summary from "./Summary";
import ImpactedJobs from "./ImpactedJobs";
import Icon from "../../../components/common/Icon";

const tabs = [
  { title: 'Summary' },
  { title: 'Impacted Jobs' },
]

const ICON_MAP = {
  "Critical": "critical",
  "Conversion drop": "trend-down-yellow",
  "Quick wins": "check-circle",
  "Proactive": "proactive",
}

const DetailedInsights = ({
  data,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <DetailedInsightsContainer>
      <Header>
        <TitleContainer>
          <IconContainer type={data.tags}>
            <Icon name={ICON_MAP[data.tags]} />
          </IconContainer>
          <TitleSubtitle>
            <Title>{data.title}</Title>
            <Subtitle>{data.description}</Subtitle>
          </TitleSubtitle>
        </TitleContainer>
        <Icon name="close" onClick={onClose} style={{ cursor: 'pointer' }} />
      </Header>
      <TabsContainer>
        {tabs.map((tab, index) => (
          <Tab
            key={tab.title}
            isActive={activeTab.title === tab.title}
            onClick={() => setActiveTab(tab)}
          >
            {tab?.title}
          </Tab>
        ))}
      </TabsContainer>
      {/* {activeTab.title === 'Summary' && <Summary data={data} />} */}
      {activeTab.title === 'Impacted Jobs' && <ImpactedJobs insight={data} />}
    </DetailedInsightsContainer>
  );
};

export default DetailedInsights;