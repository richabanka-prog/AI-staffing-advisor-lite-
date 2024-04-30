import styled from "styled-components";

export const EmployerBrandingContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  flex: 1;
`;

export const Footer = styled.div`
  border-radius: 0px 0px 6px 6px;
  border-top: 1px solid var(--Cool-Gray-200, #edf2f7);
  border-bottom: 1px solid var(--Cool-Gray-200, #edf2f7);
  background: var(--Cool-Gray-100, #f7fafc);
  display: flex;
  justify-content: unset;
  align-items: center;
`;

export const FooterText = styled.span`
  color: var(--Plain-Gray-600, #4b5563);
  font-size: 10px;
  font-weight: 400;
  line-height: 16px;

  .heading {
    color: var(--Plain-Gray-800, #252f3f);
    font-size: 10px;
    font-weight: 500;
    line-height: 16px; /* 160% */
  }
`;

export const BrandingWidgetContainer = styled.div`
  flex: 1;
  display: flex;
`;

export const EmployerBrandingStats = styled.div`
  flex: 1;
`;

export const EmployerBrandingContentContainer = styled.div`
  display: flex;
  align-items: center;
`;

export const BrandingEntity = styled.div``;

export const BrandingEntityName = styled.span`
  display: block;
  margin: 0;
  color: var(--Plain-Gray-700, #374151);
  font-size: 14px;
  font-weight: 500;
  line-height: normal;
`;

export const BrandingEntityValue = styled.span`
  display: block;
  margin: 0;
  overflow: hidden;
  color: #252f3f;
  text-overflow: ellipsis;
  font-size: 18px;
  font-weight: 600;
  line-height: 30px; /* 166.667% */
`;

export const BrandingEntityContainer = styled.div`
  display: flex;
  gap: 4rem;
`;

export const Separator = styled.div`
  height: 1px;
  background-color: #e6e6e6;
  margin-top: 2rem;
  margin-bottom: 2rem;
`;

export const EffectiveMetricStatsContainer = styled.div`
  display: flex;
  gap: 5rem;
  margin-bottom: 2rem;
`;

export const EffectiveMetricStat = styled.div``;

export const MetricColorBar = styled.div`
  background-color: ${(props) => props.barColor};
  width: 4px;
`;

export const EffectiveMetricStatContainer = styled.div`
  display: flex;
  gap: 0.75rem;
`;

export const EffectiveMetricEntity = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  justify-content: space-between;
`;

export const EffectiveMetricEntityName = styled.div`
  color: var(--Plain-Gray-700, #374151);
  font-size: 14px;
  font-weight: 500;
  line-height: normal;
`;

export const EffectiveMetricEntityCount = styled.div`
  overflow: hidden;
  color: var(--Plain-Gray-500, #6b7280);
  text-overflow: ellipsis;
  font-size: 12px;
  font-weight: 400;
  line-height: normal;
`;

export const ApplicationsDonut = styled.div`
  width: 50%;
`;

export const HiresDonut = styled.div`
  width: 50%;
`;
