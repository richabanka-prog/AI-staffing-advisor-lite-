import styled from "styled-components";

export const GeographicDistributionContainer = styled.div`
  background: #ffffff;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  height: 100%;
  flex: 1;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  gap: 1rem;

  .Demographic__label {
    color: #374151;
    font-size: 0.9rem;
    font-weight: 500;
    padding: 0.5rem 1rem;
    background: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 4px;
  }
`;

export const Body = styled.div`
  flex: 1;
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  height: 22rem;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
    font-size: 1rem;
  }
`;
export const CountryFilterContainer = styled.div`
  padding: 1rem;
  margin-right: 1rem;
  border-bottom: 1px solid #e2e8f0;
`;

export const CheckNoLocationTextContainer = styled.div`
  border-radius: 0.5rem;
  background: #f4f5fb;
  padding-left: 0.5rem;
  margin-top: 1rem;
  display: flex;
  gap: 0.5rem;
  align-items: center;
`;

export const CheckNoLocationText = styled.div`
  color: var(--Plain-Gray-500, #6b7280);
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.875rem;
`;
export const ContentContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  gap: 2rem;
`
export const ChartContainer = styled.div``;

export const TitleTextContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const InfoContainer = styled.div`
  position: relative;
`;

export const InfoTextContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 1.7rem;
  left: -9rem;
  width: 18rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  z-index: 5;
  background-color: #ffffff;
`;
export const Arrow = styled.div`
  position: absolute;
  top: 1.4rem;
  right: 0;
  left: -1.5px;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;

export const Banner = styled.div`
  background: #E8EAF6;
  border-radius: 0.5rem;
  padding: 4px 12px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  align-self: stretch;
  color: #6B7280;
  font-size: 0.8rem;
  font-weight: 400;
  line-height: 30px;
  flex: 1;
`