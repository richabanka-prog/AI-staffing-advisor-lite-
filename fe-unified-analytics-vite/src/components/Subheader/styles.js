import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const SubheaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  flex-basis: 100%;
  margin-top: 1rem;
  margin-right: 2.2rem;
  margin-left: 2rem;
  padding-bottom: 1.5rem;
  background-color: inherit;
  border-bottom: 1px solid #CBD5E0;

  @media screen and ${devices.mobile} {
    display: block;
    padding: 0.5rem 0rem 1rem;
    margin-right: 1rem;
    margin-left: 1rem;
  }

  .Schedule_button {
    padding: 0.8rem;
  }
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;

  span {
    display: flex;
    align-items: center;
    font-size: 1.2rem;
    font-weight: 600;
  }

  p {
    color: #4b5563;
    font-size: 0.9rem;
    font-weight: 400;
    margin: 0.5rem 0 0 0;
  }
`;
export const OptionsContainer = styled.div`
  display: flex;
  gap: 1rem;

  @media screen and ${devices.mobile} {
    flex-direction: column-reverse;
  }
`;
export const Buttons = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  justify-content: flex-end;

  .Subheader__button {
    padding: 0.5rem 0.8rem;

    img {
      filter: invert(75%);
    }
  }

  @media screen and ${devices.mobile} {
    justify-content: center;

    .Subheader__button {
      width: 100%;
      flex: 1;
      justify-content: center;
    }
  }
`;
export const ButtonsDropdownContainer = styled.div`
  position: absolute;
  top: calc(100% + 0.2rem);
  left: 0;
  width: 100%;
  justify-content: center;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;

  .Subheader__button {
    padding: 0.5rem 0.8rem;
    justify-content: center;
    white-space: nowrap;
  }
`;
export const ButtonContainer = styled.div`
  display: flex;
  gap: 0.05rem;
  position: relative;

  .Subheader__button-option {
    position: absolute;
    top: calc(100% + 0.2rem);
    left: 0;
    width: 100%;
    justify-content: center;
    z-index: 2;
  }

  @media screen and ${devices.mobile} {
    flex: 1;
  }
`;
export const DatepickerContainer = styled.div`
  .MainPage__Datepicker {
    @media screen and ${devices.mobileSmall} {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 1rem 0 0;

      & > * {
        flex: 1;
      }
    }
  }
  @media screen and ${devices.mobile} {
    margin-top: 1.25rem;
  }
`;
