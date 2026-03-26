import styled from "styled-components";

export const DropdownContainer = styled.div`
  position: ${(props) => (!!props.showSelected ? "relative" : "static")};
  z-index: 5;
  ${(props) => props.style};
`;
export const Button = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  background-color: #ffffff;
  padding: 0.5rem 1rem;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 0.3rem;
  color: #374151;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  min-width: 100px;

  img {
    transform: ${(props) => (props.active ? "rotateX(180deg)" : "initial")};
  }
`;
export const OptionsContainer = styled.div`
  position: absolute;
  left: 0;
  background: #ffffff;
  border: 1px solid #cbd5e0;
  box-shadow:
    0px 2px 4px rgba(0, 0, 0, 0.06),
    0px 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 0.4rem;
  border-top-left-radius: 0rem;
  border-top-right-radius: 0rem;
  z-index: 5;
  width: 100%;
  word-wrap: break-word;
  min-height: 20vh;
  max-height: 25vh;

  display: flex;
  flex-direction: column;
`;
export const Option = styled.div`
  padding: 0.7rem;
  font-weight: 400;
  font-size: 0.9rem;
  color: #374151;
  cursor: pointer;
  width: auto;
  /* word-break: break-all; */

  &:hover {
    background-color: #edf2f7;
  }
`;

export const OptionsList = styled.div`
  overflow-y: scroll;
  flex-grow: 1;
`;

export const CheckboxContainer = styled.div`
  position: relative;
  padding: 8px;
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  font-weight: 400;
  color: #252f3f;
  cursor: pointer;
  border-radius: 4px;
  &:hover {
    background-color: #edf2f7;
  }
  cursor: ${(props) => (props.optionDisabled ? "not-allowed" : "pointer")};
`;

export const SubmitButton = styled.button`
  width: 100%;
  background-color: #fff;
  padding: 8px 10px;
  border: none;
  border-top: 1px solid #e0e0e0;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  color: ${(props) => (props.disabled ? "#A0AEC0" : "#3D4759")};
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
`;

export const CustomTooltip = styled.div`
  position: absolute;
  bottom: -30px;
  left: 30;
  color: #cbd5e0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 12px;
  border-radius: 4px;
  background: #131a39;
  box-shadow:
    0px 20px 25px 0px rgba(0, 0, 0, 0.1),
    0px 10px 10px 0px rgba(0, 0, 0, 0.04);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  text-align: center;
  width: 90%;
  z-index: 3;
`;
