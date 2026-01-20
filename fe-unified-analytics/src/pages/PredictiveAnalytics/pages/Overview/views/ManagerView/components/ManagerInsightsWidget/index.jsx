import React, { useState, useMemo } from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const WidgetContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  border-bottom: 2px solid #F1F5F9;
`;

const Tab = styled.button`
  padding: 0.5rem 1rem;
  font-size: 16px;
  font-weight: 600;
  color: ${props => props.isActive ? '#303F9F' : '#64748B'};
  background: transparent;
  border: none;
  border-bottom: 2px solid ${props => props.isActive ? '#303F9F' : 'transparent'};
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: -2px;

  &:hover {
    color: #303F9F;
  }
`;

const Subtitle = styled.div`
  font-size: 12px;
  color: #64748B;
  margin-bottom: 1rem;
`;

const InsightsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
  padding-top: 0.5rem;
  min-height: 0;
  max-height: 480px;
`;

const InsightCard = styled.div`
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  padding: 1rem;
  background: white;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

const InsightHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  border-radius: 12px;
`;

const AvatarCircle = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 12px;
  color: #4C1D95;
  background-color: #C7D2FE;
  flex-shrink: 0;
`;

const InsightHeaderContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const InsightHeaderTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
`;

const RecruiterEmail = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: #3D4759;
`;

const PriorityBadge = styled.span`
  padding: 0.25rem 0.625rem;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
  background-color: ${props => {
    switch (props.priority) {
      case 'high': return '#FEF2F2';
      case 'medium': return '#FEF9E7';
      case 'low': return '#F0FDF4';
      default: return '#F3F4F6';
    }
  }};
  color: ${props => {
    switch (props.priority) {
      case 'high': return '#991B1B';
      case 'medium': return '#92400E';
      case 'low': return '#166534';
      default: return '#4B5563';
    }
  }};
`;

const InsightDescription = styled.div`
  font-size: 12px;
  color: #64748B;
  line-height: 1.5;
`;

const ActionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.75rem;
`;

const ActionItem = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 8px 16px;
  background: #F7FAFC;
  border-radius: 4px;
`;

const ActionIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748B;
  flex-shrink: 0;
  margin-top: 2px;
`;

const ActionText = styled.div`
  font-size: 12px;
  color: #475569;
  line-height: 1.5;
  flex: 1;
`;

const ActionBadgeImmediate = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.5rem;
  background-color: #EEF2FF;
  color: #3730A3;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
  white-space: nowrap;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  color: #94A3B8;
  text-align: center;
`;

const ManagerInsightsWidget = ({ data }) => {
  const [activeTab, setActiveTab] = useState('risky_jobs');
  console.log("dataNihant", data);
  // Parse the API response and transform to the expected format
  const insights = useMemo(() => {
    try {
      if (!data || !data.length) return [];
      
      return data.map(item => {
        // Parse JSON strings from API response
        const activeRecruiters = JSON.parse(item["Active Recruiters"] || "[]");
        const tags = JSON.parse(item["Tags"] || "[]");
        const recommendationsData = JSON.parse(item["Recommendations"] || "{}");
        
        return {
          recruiter_email: activeRecruiters[0] || "",
          priority: (item["Priority"] || "medium").toLowerCase(),
          tags: tags,
          what_happened: item["Title"] || "",
          recommendations: recommendationsData.actions || [],
          description: item["Description"],
          totalOrders: item["Total Orders"],
          whyHappened: JSON.parse(item["Why Happened"] || "[]"),
        };
      });
    } catch (error) {
      console.error("Error parsing insights data:", error);
      return [];
    }
  }, [data]);

  const filteredInsights = useMemo(() => {
    if (activeTab === 'quick_wins') {
      return insights.filter(insight => insight.tags?.includes('Quick Win'));
    } else {
      return insights.filter(insight => insight.tags?.includes('Risk'));
    }
  }, [insights, activeTab]);

  const getInitials = (email) => {
    if (!email) return "??";
    const namePart = email.split('@')[0];
    const parts = namePart.split(/[._]/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return namePart.substring(0, 2).toUpperCase();
  };

  const formatNameFromEmail = (email) => {
    if (!email) return "Unknown";
    const namePart = email.split('@')[0].replace(/\./g, ' ');
    return namePart
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const cleanWhatHappened = (whatHappened, recruiterEmail) => {
    if (!whatHappened || !recruiterEmail) return whatHappened || "";
    // Remove patterns like "jflores@inergroup.com has " from the beginning
    const emailPattern = new RegExp(`^${recruiterEmail.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s+has\\s+`, 'i');
    return whatHappened.replace(emailPattern, '');
  };

  return (
    <WidgetContainer>
      <Header>
        <TabsContainer>
          <Tab 
            isActive={activeTab === 'quick_wins'}
            onClick={() => setActiveTab('quick_wins')}
          >
            Quick Wins
          </Tab>
          <Tab 
            isActive={activeTab === 'risky_jobs'}
            onClick={() => setActiveTab('risky_jobs')}
          >
            Risky Orders
          </Tab>
        </TabsContainer>
      </Header>

      <Subtitle>High-impact opportunities for recruiters for immediate action</Subtitle>

      <InsightsContainer>
        {filteredInsights.length === 0 ? (
          <EmptyState>
            <Icon name="check-circle" width={48} height={48} style={{ color: '#CBD5E1', marginBottom: '1rem' }} />
            <div style={{ fontSize: '14px', fontWeight: 500 }}>
              No insights available
            </div>
          </EmptyState>
        ) : (
          filteredInsights.map((insight, index) => {
            const cleanedDescription = cleanWhatHappened(insight.what_happened, insight.recruiter_email);

            return (
              <InsightCard key={index}>
                <InsightHeader>
                  <AvatarCircle>
                    {getInitials(insight.recruiter_email)}
                  </AvatarCircle>
                  <InsightHeaderContent>
                    <InsightHeaderTop>
                      <RecruiterEmail>{formatNameFromEmail(insight.recruiter_email)}</RecruiterEmail>
                      <PriorityBadge priority={insight.priority}>
                        {insight.priority} priority
                      </PriorityBadge>
                    </InsightHeaderTop>
                    <InsightDescription>{cleanedDescription}</InsightDescription>
                  </InsightHeaderContent>
                </InsightHeader>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#3D4759', fontFamily:"San Francisco" , lineHeight: '1.6' }}>Why it happened:</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {
                    insight?.whyHappened?.map((item, index) => {
                      return (
                        <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '14px', fontWeight: 400, color: '#3D4759', fontFamily: "San Francisco", lineHeight: '1.6' }}>
                          <span style={{ color: '#3D4759', flexShrink: 0 }}>•</span>
                          <span>{item}</span>
                        </div>
                      );
                    })
                  }
                </div>

                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: '#3D4759', fontFamily:"San Francisco" , lineHeight: '1.6' }}>Recommended actions:</div>
                {insight.recommendations && insight.recommendations.length > 0 && (
                  <ActionsList>
                    {insight.recommendations.map((action, actionIndex) => {
                      const isImmediate = action.action_type === 'Immediate';
                      return (
                        <ActionItem key={actionIndex} isImmediate={isImmediate}>
                          <ActionIcon>
                            {/* <Icon name="ai-large" width={14} height={14} /> */}
                            <InfoOutlinedIcon  sx={{ fontSize: '14px', color: '#2196F3' }}/>
                          </ActionIcon>
                          <ActionText>{action.action}</ActionText>
                          {isImmediate && (
                            <ActionBadgeImmediate>
                              <Icon name="lightning" width={12} height={12} />
                              Immediate fix
                            </ActionBadgeImmediate>
                          )}
                        </ActionItem>
                      );
                    })}
                  </ActionsList>
                )}
                </div>
                </div>
              </InsightCard>
            );
          })
        )}
      </InsightsContainer>
    </WidgetContainer>
  );
};

export default ManagerInsightsWidget;