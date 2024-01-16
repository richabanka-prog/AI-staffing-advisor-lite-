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
                    <JDContainer>
                      Publicis Sapient is looking for an Endur ETRM Solution Architect to support the translation and construction of our clients' business problems into creative technology solutions during this exciting time of growth for the energy and commodities sector. You'll provide mentorship and direction to project teams, flexing your technical skills to develop solutions. We are on a mission to transform the world, and you will be instrumental in shaping how we do it with your ideas, thoughts, and solutions.<br /><br /><strong>Your Impact</strong><ul><li>Engage with Business and IT stakeholders and implement client's business requirements on Endur.</li><li>Provide functional and technical leadership for ETRM software implementations centered on Endur </li><li>Lead requirements analysis, functional design, solution architecture, technical design, and implementation for TRM solutions and its integrations with other related systems</li><li>Perform technology assessments, project estimations, and planning</li><li>Implement technology solutions with modern engineering practices, ideally using Cloud services, DevOps, CI/CD, automated unit testing and functional testing frameworks</li><li>Provide leadership and technical direction to the project team of 10+ people</li></ul><br /><br /><b>Qualifications</b><br /><br /><ul><li>Extensive understanding and experience on the Endur platform</li><li>Extensive understanding of the ETRM space </li><li>Experience in delivering programs using Scaled Agile framework (SAFe) is preferred</li><li>Solid business understanding of trade lifecycle of different asset classes such as crude, refined products, natural gas, NGLs, power, etc.</li><li>Good understanding of physical and financial instruments - purchase, sale, buy-sell, logistics, blending, inventory, futures, swaps, options, etc.</li><li>Experience with developing TRM product customizations/extensions such as business rules, reports, contract templates, invoice templates, system processes, and understanding of product data model.</li><li>Experience with integration of TRM solutions with other enterprise systems such as e-confirm, ICE/CME Exchanges, SAP, Oracle, Shipping, Veson, etc.</li></ul><strong>Set Yourself Apart With</strong><ul><li>Experience with CI/CD tools for build and release processes (e.g., Ansible, Jenkins, Terraform for infrastructure as code, etc.)</li><li>Experience in developing PaaS applications on Cloud using serverless components, messaging services, integration components, databases, etc.</li><li>Advanced certifications on Cloud computing platforms</li></ul><br /><br /><b>Additional Information</b><br /><br /> Pay Range: $129,000 - $252,000<br /><br />The range shown represents a grouping of relevant ranges currently in use at Publicis Sapient. Actual range for this position may differ, depending on location and specific skillset required for the work itself.<br /><br /><strong>Benefits of Working Here:</strong><ul><li>Flexible vacation policy; time is not limited, allocated, or accrued</li><li>15 paid holidays throughout the year</li><li>Generous parental leave and new parent transition program</li><li>Tuition reimbursement</li><li>Corporate gift matching program</li></ul>As part of our dedication to an inclusive and diverse workforce, Publicis Sapient is committed to Equal Employment Opportunity without regard for race, color, national origin, ethnicity, gender, protected veteran status, disability, sexual orientation, gender identity, or religion. We are also committed to providing reasonable accommodations for qualified individuals with disabilities and disabled veterans in our job application procedures. If you need assistance or an accommodation due to a disability, you may contact us at hiring@publicissapient.com or you may call us at +1-617-621-0200.<br /><br /><b>Company Description</b><br /><br /> Publicis Sapient is a digital transformation partner helping established organizations get to their future, digitally-enabled state, both in the way they work and the way they serve their customers. We help unlock value through a start-up mindset and modern methods, fusing strategy, consulting and customer experience with agile engineering and problem-solving creativity. United by our core values and our purpose of helping people thrive in the brave pursuit of next, our 20,000+ people in 53 offices around the world combine experience across technology, data sciences, consulting and customer obsession to accelerate our clients' businesses through designing the products and services their customers truly value.
                    </JDContainer>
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
