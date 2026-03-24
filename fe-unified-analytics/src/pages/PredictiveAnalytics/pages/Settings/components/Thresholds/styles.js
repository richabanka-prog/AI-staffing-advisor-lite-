import styled from "styled-components";

export const ThresholdContainer = styled.div`
  background: white;
  padding: 24px;
`;

export const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 0;
`;

export const Label = styled.span`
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
  border: ${(props) => (props.error ? "1px solid #D32F2F" : "1px solid #e2e8f0")};
  border-radius: 4px;
  font-size: 14px;
  text-align: center;

  &:focus {
    outline: none;
    border-color: ${(props) => (props.error ? "#D32F2F" : "#3182ce")};
    box-shadow: 0 0 0 3px rgba(49, 130, 206, 0.1);
  }

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    /* -webkit-appearance: none; */
    margin-left: 0.1rem;
  }

  &[type="number"] {
    /* -moz-appearance: textfield; */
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
  height: 8px;
  background-color: #e2e8f0;
  border-radius: 2px;
`;

export const SliderRange = styled.div`
  position: absolute;
  height: 100%;
  background-color: #303f9f;
  border-radius: 2px;
  pointer-events: none;
`;

export const SliderHandle = styled.div`
  position: absolute;
  width: 16px;
  height: 16px;
  background-color: white;
  border: 2px solid #303f9f;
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

export const ErrorBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #3d4759;
  font-size: 14px;
  font-weight: 400;
  border: 1px solid #ef9a9a;
  background-color: #ffebee;
  padding: 12px 16px;
  border-radius: 4px;
`;
