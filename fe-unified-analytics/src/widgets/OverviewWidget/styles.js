import styled from "styled-components";

export const SummaryWidgetWrapper = styled.div`
  display: flex;
  flex-direction: column;
  max-width: ${(props) => (props.maxWidth ? props.maxWidth : "1096px")};
  border-radius: 0.8rem;
  background: #ffffff;
  overflow: auto;
`;
// Uncomment for react run
export const Widget = styled.div`
  display: flex;
  width: 100%;
  padding: 1.3rem 1rem;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;

  &:nth-child(even) {
    background-color: #f7fafc;
  }

  &:last-child {
    border-bottom: none;
  }
`;

export const SummaryWidgetHeader = styled.div`
  display: flex;
  flex: 1;
  justify-content: space-between;
  padding: 0.5rem 1rem 0.8rem 1rem;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
  padding-top: 0.5rem;
`;

// For looker customisation
//   const Widget = styled.div`
//   display: flex;
//   border-left:0px;
//   border-right:0px;
//   border-top: 1px solid #e2e8f0;
//   padding: 16px 4px;
//   background: #ffffff;
//   align-items: center;
// `;
//   const SummaryWidgetHeader = styled.div`
//     display: flex;
//     flex-direction:row;
//     justify-content:space-between;
//     background:#fff;
//     padding: 12px 20px 16px 20px;
//     border-top-left-radius: 12px;
//     border-top-right-radius: 12px;
//     border-left: 0px solid #e2e8f0;
//     border-right: 0px solid #e2e8f0;
//     border-top: 0px solid #e2e8f0;
//   `;
// For looker customisation ends
export const Label = styled.div`
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 24px;
  color: #374151;
  margin-left: 0.6rem;
`;
export const Title = styled.div`
  font-style: normal;
  font-weight: 600;
  font-size: 1rem;
  line-height: 24px;
  color: #374151;
`;

export const ValueH6 = styled.div`
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  line-height: 14px;
  color: #6b7280;
`;

export const ValueH7Med = styled.div`
  font-weight: 600;
  font-size: 18px;
  color: #252f3f;
`;

export const Span = styled.div`
  display: flex;
`;

export const EmptyData = styled.p`
  font-weight: 500;
  font-size: 1rem;
  line-height: 2rem;
  width: max-content;
  display: flex;
  align-items: center;
  text-align: right;
  color: #9fa6b2;
`;
