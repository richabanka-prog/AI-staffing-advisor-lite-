import React, { useState, useMemo, useImperativeHandle, forwardRef, useEffect, useRef } from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const WidgetContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  min-height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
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
  font-size: 14px;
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

const ToggleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 13px;
  color: #64748B;
`;

const ToggleSwitch = styled.label`
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
`;

const ToggleInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;

  &:checked + span {
    background-color: #303F9F;
  }

  &:checked + span:before {
    transform: translateX(16px);
  }
`;

const ToggleSlider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #CBD5E1;
  transition: 0.3s;
  border-radius: 20px;

  &:before {
    position: absolute;
    content: "";
    height: 14px;
    width: 14px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    transition: 0.3s;
    border-radius: 50%;
  }
`;

const InsightsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  overflow-y: auto;
  padding-top: 1rem;
  flex: 1;
  max-height: 480px;
`;

const InsightTile = styled.div`
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  width: 100%;

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

const InsightHeader = styled.div`
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  background: ${props => props.isExpanded ? '#FAFAFA' : 'white'};
  border-radius: 12px;
`;

const InsightContent = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const InsightTitle = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #1E293B;
  line-height: 1.4;
  flex: 1;
  min-width: 300px;
`;

const InsightBadges = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: nowrap;
  flex-shrink: 0;
`;

const PriorityBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  background-color: ${props => {
    switch (props.priority) {
      case 'high': return '#FFEBEE';
      case 'medium': return '#FEF9E7';
      case 'low': return '#F0FDF4';
      default: return '#F3F4F6';
    }
  }};
  color: ${props => {
    switch (props.priority) {
      case 'high': return '#D32F2F';
      case 'medium': return '#92400E';
      case 'low': return '#166534';
      default: return '#4B5563';
    }
  }};
  text-transform: capitalize;
`;

const ActionBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  background-color: #E4E8FF;
  color: #3D5AFE;
`;

const ExpandIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
  transform: ${props => props.isExpanded ? 'rotate(180deg)' : 'rotate(0deg)'};
  color: #64748B;
`;

const ExpandedContent = styled.div`
  padding:12px 16px 12px 16px;
  border-top: 1px solid #F1F5F9;
  background: #FAFAFA;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`;

const Section = styled.div`
display: flex;
flex-direction: column;
gap: 4px;
`;

const SectionTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #3D4759;
`;

const ActionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ActionItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 16px;
  background: #EFF3F8;
  border-radius: 4px;
`;


const ActionText = styled.div`
  font-size: 15px;
  color: #3D4759;
  line-height: 1.5;
  font-weight: 500;
  flex: 1;
`;

const ActionBadgeImmediate = styled.div`
  display: flex;
  align-items: center;
  gap: 0.375rem;
  color: #3D5AFE;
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

const ImmediateActionTile = styled.div`
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  padding: 1rem;
  background: white;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  transition: all 0.2s ease;
  border-left: 3px solid #3730A3;

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
`;

const ImmediateActionContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ImmediateActionText = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #1E293B;
  line-height: 1.4;
`;

const ImmediateActionMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 12px;
  color: #64748B;
`;

const MetaLabel = styled.span`
  font-weight: 500;
  color: #475569;
`;

const InsightsWidget = forwardRef(({ data }, ref) => {
  const [activeTab, setActiveTab] = useState('risky_jobs');
  const [expandedInsightIndex, setExpandedInsightIndex] = useState(null);
  const widgetContainerRef = useRef(null);
  const insightRefs = useRef({});
  const pendingExpandTitle = useRef(null);

  // Parse and transform API data to insights format
  const insights = useMemo(() => {
    try {
      if (!data || !data.length) return [];
      
      return data.map((item, index) => {
        // Parse JSON strings from API
        const tags = JSON.parse(item["Tags"] || "[]");
        const recommendationsData = JSON.parse(item["Recommendations"] || "{}");
        
        return {
          id: index,
          title: item["Title"] || "",
          what_happened: item["Title"] || item["Description"] || "",
          description: item["Description"] || "",
          priority: (item["Priority"] || "medium").toLowerCase(),
          tags: tags,
          recommendations: {
            actions: recommendationsData.actions || [],
            expected_outcome: recommendationsData.expected_outcome || ""
          },
          totalOrders: item["Total Orders"],
          whyHappened : JSON.parse(item["Why Happened"] || "[]"),
        };
      });
    } catch (error) {
      console.error("Error parsing insights data:", error);
      return [];
    }
  }, [data]);

  // Filter insights based on active tab
  const filteredInsights = useMemo(() => {
    let filtered = insights;

    // Filter by tab
    if (activeTab === 'quick_wins') {
      filtered = filtered.filter(insight => 
        insight.tags?.includes('Quick Win')
      );
    } else {
      filtered = filtered.filter(insight => 
        insight.tags?.includes('Risk')
      );
    }

    return filtered;
  }, [insights, activeTab]);


  // Count immediate actions for an insight
  const countImmediateActions = (insight) => {
    return insight.recommendations?.actions?.filter(action => 
      action.action_type === 'Immediate'
    ).length || 0;
  };

  const toggleInsight = (index) => {
    setExpandedInsightIndex(expandedInsightIndex === index ? null : index);
  };

  // Expose methods to parent component via ref
  useImperativeHandle(ref, () => ({
    expandInsightByTitle: (title) => {
      // Find the insight by title in all insights
      const insight = insights.find(ins => ins.title === title || ins.what_happened === title);
      if (!insight) return false;

      // Determine which tab this insight belongs to
      const isQuickWin = insight.tags?.includes('Quick Win');
      const isRisk = insight.tags?.includes('Risk');
      
      // Store the title to expand after tab switch
      pendingExpandTitle.current = title;
      
      // Determine target tab and switch if needed
      if (isQuickWin && activeTab !== 'quick_wins') {
        setActiveTab('quick_wins');
      } else if (isRisk && activeTab !== 'risky_jobs') {
        setActiveTab('risky_jobs');
      } else {
        // Already on correct tab, expand immediately
        const matchingIndex = filteredInsights.findIndex(ins => 
          ins.title === title || ins.what_happened === title
        );
        
        if (matchingIndex >= 0) {
          setExpandedInsightIndex(matchingIndex);
          pendingExpandTitle.current = null;
          
          // Scroll to the insight after a brief delay to ensure it's rendered
          setTimeout(() => {
            const insightKey = `insight-${matchingIndex}`;
            const insightElement = insightRefs.current[insightKey];
            if (insightElement) {
              insightElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else if (widgetContainerRef.current) {
              widgetContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          }, 100);
        }
      }
      
      return true;
    },
    scrollToWidget: () => {
      if (widgetContainerRef.current) {
        widgetContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }));

  // Handle expansion after tab switch
  useEffect(() => {
    if (pendingExpandTitle.current && filteredInsights.length > 0) {
      const title = pendingExpandTitle.current;
      const matchingIndex = filteredInsights.findIndex(ins => 
        ins.title === title || ins.what_happened === title
      );
      
      if (matchingIndex >= 0) {
        setExpandedInsightIndex(matchingIndex);
        pendingExpandTitle.current = null;
        
        // Scroll to the insight after a brief delay to ensure it's rendered
        setTimeout(() => {
          const insightKey = `insight-${matchingIndex}`;
          const insightElement = insightRefs.current[insightKey];
          if (insightElement) {
            insightElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          } else if (widgetContainerRef.current) {
            widgetContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 150);
      }
    }
  }, [activeTab, filteredInsights]);

  return (
    <WidgetContainer ref={widgetContainerRef}>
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

      <InsightsContainer>
        {filteredInsights.length === 0 ? (
          <EmptyState>
            <Icon name="check-circle" width={48} height={48} style={{ color: '#CBD5E1', marginBottom: '1rem' }} />
            <div style={{ fontSize: '14px', fontWeight: 500 }}>
              No insights available
            </div>
          </EmptyState>
        ) : (
          filteredInsights.map((insight, idx) => {
            const immediateActionsCount = countImmediateActions(insight);
            const isExpanded = expandedInsightIndex === idx;

            const insightKey = `insight-${idx}`;
            return (
              <InsightTile 
                key={`${insight.id}-${idx}`}
                ref={(el) => {
                  if (el) insightRefs.current[insightKey] = el;
                }}
              >
                <InsightHeader 
                  onClick={() => toggleInsight(idx)}
                  isExpanded={isExpanded}
                >
                  <InsightContent>
                    <InsightTitle>
                      {insight.what_happened}
                    </InsightTitle>
                    <InsightBadges>
                      <PriorityBadge priority={insight.priority}>
                        {insight.priority} priority
                      </PriorityBadge>
                      {immediateActionsCount > 0 && (
                        <ActionBadge>
                          {immediateActionsCount} immediate fix{immediateActionsCount > 1 ? 'es' : ''}
                        </ActionBadge>
                      )}
                    </InsightBadges>
                  </InsightContent>
                  <ExpandIcon isExpanded={isExpanded}>
                    <Icon name="arrow-down-solid" width={16} height={16} />
                  </ExpandIcon>
                </InsightHeader>

                {isExpanded && (
                  <ExpandedContent>
                    {insight.recommendations?.actions && insight.recommendations.actions.length > 0 && (
                      
                      <>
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
                      <Section>
                        <SectionTitle>Recommended actions:</SectionTitle>
                        <ActionsList>
                          {insight.recommendations.actions.map((action, index) => {
                            const isImmediate = action.action_type === 'Immediate';
                            return (
                              <ActionItem key={index} isImmediate={isImmediate}>
                                <InfoOutlinedIcon  sx={{ fontSize: '14px', color: '#2196F3' }}/>
                                <ActionText>{action.action}</ActionText>
                                {isImmediate && (
                                  <ActionBadgeImmediate>
                                    <Icon name="lightning" width={14} height={14} />
                                    <span style={{ fontSize: '14px', fontWeight: 500, color: '#3D4759', fontFamily: "San Francisco", lineHeight: '1.6' }}>Immediate fix</span>
                                  </ActionBadgeImmediate>
                                )}
                              </ActionItem>
                            );
                          })}
                        </ActionsList>
                      </Section>
                      </>
                    )}
                  </ExpandedContent>
                )}
              </InsightTile>
            );
          })
        )}
      </InsightsContainer>
    </WidgetContainer>
  );
});

InsightsWidget.displayName = 'InsightsWidget';

export default InsightsWidget;