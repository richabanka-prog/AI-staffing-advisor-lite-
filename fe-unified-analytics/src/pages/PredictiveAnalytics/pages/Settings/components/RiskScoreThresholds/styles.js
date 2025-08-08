import styled from "styled-components";

export const RiskScoreCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin-bottom: 24px;
`;

export const RiskScoreHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

export const RiskScoreTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const RiskScoreDescription = styled.p`
  font-size: 14px;
  color: #718096;
  margin: 0 0 24px 0;
  line-height: 1.5;
`;

export const CollapseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  color: #718096;
  font-size: 12px;
  
  &:hover {
    background-color: #f7fafc;
  }
`;

export const RiskScoreRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid #e2e8f0;
  
  &:last-child {
    border-bottom: none;
  }
`;

export const RiskLabel = styled.span`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
  color: #2d3748;
  background-color: #d4edda;
  align-self: flex-start;
`;

export const RangeInputs = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #4a5568;
`;

export const RangeInput = styled.input`
  width: 60px;
  padding: 6px 8px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  font-size: 14px;
  text-align: center;
  
  &:focus {
    outline: none;
    border-color: #3182ce;
    box-shadow: 0 0 0 3px rgba(49, 130, 206, 0.1);
  }
  
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  
  &[type=number] {
    -moz-appearance: textfield;
  }
`;

export const RangeSlider = styled.div`
  width: 100%;
  height: 20px;
  display: flex;
  align-items: center;
  margin-top: 8px;
`;

export const SliderTrack = styled.div`
  position: relative;
  width: 100%;
  height: 4px;
  background-color: #e2e8f0;
  border-radius: 2px;
`;

export const SliderRange = styled.div`
  position: absolute;
  height: 100%;
  background-color: #3182ce;
  border-radius: 2px;
  pointer-events: none;
`;

export const SliderHandle = styled.div`
  position: absolute;
  width: 16px;
  height: 16px;
  background-color: white;
  border: 2px solid #3182ce;
  border-radius: 50%;
  cursor: pointer;
  transform: translateX(-50%);
  top: 50%;
  transform: translate(-50%, -50%);
  
  &:hover {
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }
  
  &:active {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  }
`; 