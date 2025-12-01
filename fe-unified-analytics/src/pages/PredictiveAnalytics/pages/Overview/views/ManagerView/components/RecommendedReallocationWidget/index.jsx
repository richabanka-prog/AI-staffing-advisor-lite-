import React, { useMemo } from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";

const WidgetContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Header = styled.div`
  margin-bottom: 1rem;
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #3D4759;
`;

const Subtitle = styled.div`
  font-size: 14px;
  color: #64748B;
`;

const RecommendationsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
  min-height: 0;
`;

const RecommendationCard = styled.div`
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  padding: 1.25rem 1.5rem;
  background: white;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
`;

const TransferHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.25rem;
`;

const RecruiterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

const Label = styled.div`
  font-size: 14px;
  color: #64748B;
  font-weight: 400;
`;

const RecruiterInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const AvatarCircle = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 13px;
  color: #4C1D95;
  background-color: #C7D2FE;
  flex-shrink: 0;
`;

const RecruiterName = styled.div`
  font-size: 15px;
  font-weight: 500;
  color: #1E293B;
`;

const ArrowIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #CBD5E1;
  flex-shrink: 0;
  margin-top: 1.25rem;
`;

const BadgeAndReason = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
`;

const TypeBadge = styled.span`
  padding: 0.375rem 0.75rem;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  background-color: #FEE2E2;
  color: #DC2626;
  white-space: nowrap;
  text-transform: lowercase;
  flex-shrink: 0;
  
  &::first-letter {
    text-transform: uppercase;
  }
`;

const Reason = styled.div`
  font-size: 13px;
  color: #475569;
  font-weight: 400;
  line-height: 1.5;
`;

const ImpactSection = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 2.5rem;
`;

const ImpactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
`;

const ImpactIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #22C55E;
  margin-top: 1px;
`;

const ImpactContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
`;

const ImpactValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #22C55E;
  line-height: 1.3;
`;

const ImpactLabel = styled.div`
  font-size: 12px;
  color: #94A3B8;
  font-weight: 400;
`;

const InfoIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #60A5FA;
  margin-top: 1px;
`;

const OrdersValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #3B82F6;
  line-height: 1.3;
`;

const OrdersLabel = styled.div`
  font-size: 12px;
  color: #94A3B8;
  font-weight: 400;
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

const RecommendedReallocationWidget = ({ managerData }) => {
  const recommendations = useMemo(() => {
    return managerData?.reallocation?.recommendations || [];
  }, [managerData]);

  const getInitials = (email) => {
    const namePart = email.split('@')[0];
    const parts = namePart.split(/[._]/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return namePart.substring(0, 2).toUpperCase();
  };

  const formatNameFromEmail = (email) => {
    const namePart = email.split('@')[0].replace(/\./g, ' ');
    return namePart
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const formatType = (type) => {
    return type.replace(/_/g, ' ').split(' ').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <WidgetContainer>
      <Header>
        <Title>Recommended reallocations</Title>
        <Subtitle>Orders that could be reassigned to improve team performance</Subtitle>
      </Header>

      <RecommendationsContainer>
        {recommendations.length === 0 ? (
          <EmptyState>
            <Icon name="check-circle" width={48} height={48} style={{ color: '#CBD5E1', marginBottom: '1rem' }} />
            <div style={{ fontSize: '14px', fontWeight: 500 }}>
              No reallocation recommendations
            </div>
          </EmptyState>
        ) : (
          recommendations.map((recommendation, index) => (
            <RecommendationCard key={index}>
              <TransferHeader>
                <RecruiterSection>
                  <Label>From</Label>
                  <RecruiterInfo>
                    <AvatarCircle>
                      {getInitials(recommendation.from_recruiter)}
                    </AvatarCircle>
                    <RecruiterName>
                      {formatNameFromEmail(recommendation.from_recruiter)}
                    </RecruiterName>
                  </RecruiterInfo>
                </RecruiterSection>

                <ArrowIcon>
                  <Icon name="arrow-right" width={24} height={24} />
                </ArrowIcon>

                <RecruiterSection>
                  <Label>To</Label>
                  <RecruiterInfo>
                    <AvatarCircle>
                      {getInitials(recommendation.to_recruiters?.[0] || '')}
                    </AvatarCircle>
                    <RecruiterName>
                      {formatNameFromEmail(recommendation.to_recruiters?.[0] || '')}
                    </RecruiterName>
                  </RecruiterInfo>
                </RecruiterSection>
              </TransferHeader>

              <BadgeAndReason>
                <TypeBadge>{formatType(recommendation.type)}</TypeBadge>
                <Reason>{recommendation.reason}</Reason>
              </BadgeAndReason>

              <ImpactSection>
                <ImpactItem>
                  <ImpactIcon>
                    <Icon name="trend-up-blue" width={18} height={18} />
                  </ImpactIcon>
                  <ImpactContent>
                    <ImpactValue>
                      {recommendation.expected_improvement.startsWith('+') || recommendation.expected_improvement.startsWith('-') 
                        ? recommendation.expected_improvement 
                        : `+${recommendation.expected_improvement}`}
                    </ImpactValue>
                    <ImpactLabel>Expected impact</ImpactLabel>
                  </ImpactContent>
                </ImpactItem>

                <ImpactItem>
                  <InfoIcon>
                    <Icon name="CRM__errorInfo" width={18} height={18} />
                  </InfoIcon>
                  <ImpactContent>
                    <OrdersValue>{recommendation.num_orders} orders to reallocate</OrdersValue>
                    <OrdersLabel>Affected orders</OrdersLabel>
                  </ImpactContent>
                </ImpactItem>
              </ImpactSection>
            </RecommendationCard>
          ))
        )}
      </RecommendationsContainer>
    </WidgetContainer>
  );
};

export default RecommendedReallocationWidget;

