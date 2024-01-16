import React, { useState } from 'react';

import {
  JobOptimisationContainer,
  Header,
  Title,
  ScoreText,
  ScoreBarContainer,
  ScoreContainer,
  Label,
  TabsContainer,
  TabContentContainer,
  TabSectionTitle,
  JDContainer,
  JdSection,
  JdScoreSection,
  ScoreIndicator,
} from "./styles"
import ScoreScale from "../../../assets/icons/scoreProgressBarLong.svg"

import Tab from '../../../components/common/Tab';
import JDScoreTable from '../JDScoreTable';
import JobOptimisePrompt from "../JobOptimisePrompt"
import ScoreBanner from '../ScoreBanner';

const TABS = [
  { title: "Original job description", },
  { title: "Optimised job description", },
]
const JobOptimisation = () => {
  const [selectedTab, setSelectedTab] = useState(TABS[0].title)

  const handleTabChange = (tab) => {
    setSelectedTab(tab)
  }

  return (
    <JobOptimisationContainer>
      <Header>
        <Title>Software engineering</Title>
      </Header>
      <ScoreContainer>
        <ScoreText>Your score</ScoreText>
        <ScoreBarContainer>
          <img src={ScoreScale} width="100%" />
          <Label type="low">Low</Label>
          <Label type="high">High</Label>
          <ScoreBanner type="original" length="long" className="JobOptimisation__ScoreBanner" style={{ left: "20%" }} />
          <ScoreBanner type="optimised" length="long" className=" JobOptimisation__ScoreBanner" style={{ left: "70%" }} />
        </ScoreBarContainer>
        <TabsContainer>
          <Tab
            options={TABS}
            selected={selectedTab}
            onTabChange={handleTabChange} />
          <TabContentContainer>
            {
              selectedTab === TABS[0].title && (
                <>
                  <JdSection>
                    <TabSectionTitle>Original Job description</TabSectionTitle>
                    <JDContainer />
                  </JdSection>
                  <JdScoreSection>
                    <TabSectionTitle>Original Job description score</TabSectionTitle>
                    <JDScoreTable />
                  </JdScoreSection>
                </>
              )
            }
            {
              selectedTab === TABS[1].title && (
                <>
                  <JdSection>
                    <TabSectionTitle>Optimised Job description</TabSectionTitle>
                    <JDContainer />
                  </JdSection>
                  <JdScoreSection>
                    <TabSectionTitle>Optimised Job description score</TabSectionTitle>
                    {/* <JDScoreTable /> */}
                    <JobOptimisePrompt />
                  </JdScoreSection>
                </>
              )
            }
          </TabContentContainer>
        </TabsContainer>
      </ScoreContainer>
    </JobOptimisationContainer>
  );
}

export default JobOptimisation;
