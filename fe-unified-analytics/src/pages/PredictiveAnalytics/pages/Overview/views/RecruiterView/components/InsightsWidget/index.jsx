import React, { useState, useMemo } from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";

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
  text-transform: capitalize;
`;

const ActionBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  background-color: #EEF2FF;
  color: #3730A3;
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
  padding: 0 1rem 1rem 1rem;
  border-top: 1px solid #F1F5F9;
  background: #FAFAFA;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`;

const Section = styled.div`
  margin-top: 1rem;
`;

const SectionTitle = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: #64748B;
  margin-bottom: 0.5rem;
`;

const ActionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ActionItem = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem;
  background: white;
  border-radius: 6px;
  border-left: 3px solid ${props => props.isImmediate ? '#3730A3' : '#E5E7EB'};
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
  font-size: 13px;
  color: #475569;
  line-height: 1.5;
  flex: 1;
`;

const ActionBadgeImmediate = styled.div`
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.625rem;
  background-color: #EEF2FF;
  color: #3730A3;
  border-radius: 12px;
  font-size: 11px;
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

const InsightsWidget = ({ data }) => {
  const [activeTab, setActiveTab] = useState('quick_wins');
  const [showImmediateOnly, setShowImmediateOnly] = useState(false);
  const [expandedInsightIndex, setExpandedInsightIndex] = useState(null);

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
          totalOrders: item["Total Orders"]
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

    // If showing immediate actions only, filter all insights with immediate actions
    if (showImmediateOnly) {
      filtered = filtered.filter(insight => 
        insight.recommendations?.actions?.some(action => 
          action.action_type === 'Immediate'
        )
      );
      return filtered;
    }

    // Otherwise filter by tab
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
  }, [insights, activeTab, showImmediateOnly]);

  // Get all immediate actions with metadata
  const immediateActions = useMemo(() => {
    if (!showImmediateOnly) return [];
    
    const actions = [];
    filteredInsights.forEach(insight => {
      const immediateActionsForInsight = insight.recommendations?.actions?.filter(
        action => action.action_type === 'Immediate'
      ) || [];
      
      immediateActionsForInsight.forEach(action => {
        // Extract order name from title (pattern: "...: 'ORDER_NAME' for CLIENT_NAME")
        let orderName = 'N/A';
        let clientName = 'N/A';
        if (insight.title) {
          const orderMatch = insight.title.match(/'([^']+)'/);
          if (orderMatch && orderMatch[1]) {
            orderName = orderMatch[1];
          }
          // Extract client name (pattern: "... for CLIENT_NAME")
          const clientMatch = insight.title.match(/for\s+(.+)$/);
          if (clientMatch && clientMatch[1]) {
            clientName = clientMatch[1];
          }
        }
        
        actions.push({
          action: action.action,
          order: orderName,
          client: clientName,
          insightId: insight.id
        });
      });
    });
    
    return actions;
  }, [filteredInsights, showImmediateOnly]);

  // Count immediate actions for an insight
  const countImmediateActions = (insight) => {
    return insight.recommendations?.actions?.filter(action => 
      action.action_type === 'Immediate'
    ).length || 0;
  };

  const toggleInsight = (index) => {
    setExpandedInsightIndex(expandedInsightIndex === index ? null : index);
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
            Risky Jobs
          </Tab>
        </TabsContainer>
        <ToggleContainer>
          <ToggleSwitch>
            <ToggleInput 
              type="checkbox"
              checked={showImmediateOnly}
              onChange={(e) => setShowImmediateOnly(e.target.checked)}
            />
            <ToggleSlider />
          </ToggleSwitch>
          <span>Show immediate actions only</span>
        </ToggleContainer>
      </Header>

      <InsightsContainer>
        {showImmediateOnly ? (
          // Show immediate actions view
          immediateActions.length === 0 ? (
            <EmptyState>
              <Icon name="check-circle" width={48} height={48} style={{ color: '#CBD5E1', marginBottom: '1rem' }} />
              <div style={{ fontSize: '14px', fontWeight: 500 }}>
                No immediate actions required
              </div>
            </EmptyState>
          ) : (
            immediateActions.map((actionItem, idx) => (
              <ImmediateActionTile key={`immediate-${idx}`}>
                <ImmediateActionContent>
                  <ImmediateActionText>{actionItem.action}</ImmediateActionText>
                  <ImmediateActionMeta>
                    <MetaItem>
                      <span>Order: <MetaLabel>{actionItem.order}</MetaLabel></span>
                    </MetaItem>
                    <MetaItem>
                      <span>Client: <MetaLabel>{actionItem.client}</MetaLabel></span>
                    </MetaItem>
                  </ImmediateActionMeta>
                </ImmediateActionContent>
                <ActionBadgeImmediate>
                  <Icon name="lightning" width={14} height={14} />
                  Immediate fix
                </ActionBadgeImmediate>
              </ImmediateActionTile>
            ))
          )
        ) : (
          // Show normal insights view
          filteredInsights.length === 0 ? (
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

            return (
              <InsightTile key={`${insight.id}-${idx}`}>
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
                      <Section>
                        <SectionTitle>Recommended actions:</SectionTitle>
                        <ActionsList>
                          {insight.recommendations.actions.map((action, index) => {
                            const isImmediate = action.action_type === 'Immediate';
                            return (
                              <ActionItem key={index} isImmediate={isImmediate}>
                                <ActionIcon>
                                  <Icon name="ai-large" width={14} height={14} />
                                </ActionIcon>
                                <ActionText>{action.action}</ActionText>
                                {isImmediate && (
                                  <ActionBadgeImmediate>
                                    <Icon name="lightning" width={14} height={14} />
                                    Immediate fix
                                  </ActionBadgeImmediate>
                                )}
                              </ActionItem>
                            );
                          })}
                        </ActionsList>
                      </Section>
                    )}
                  </ExpandedContent>
                )}
              </InsightTile>
            );
          })
          )
        )}
      </InsightsContainer>
    </WidgetContainer>
  );
};

export default InsightsWidget;