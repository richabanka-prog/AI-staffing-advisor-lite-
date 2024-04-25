import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const SaveFiltersContainer = styled.div`

  .SaveFilterModal {
    display: flex;
    align-items: center;
    justify-content: center;
  }
 
`
export const ButtonContainer = styled.div`
  display: flex;
  gap: 0.05rem;
  position: relative;

  .SaveFilter__button {
    padding: 0.5rem 0.8rem;
    justify-content: center;
    white-space: nowrap;
  }

  .SaveFilter__button-arrow {
    padding: 0.5rem 0.8rem;

    img {
      filter: invert(100%);
      transform: rotateX(180deg);
    }
  }

  .Report__options {
    position: absolute;
    top: calc(100%);
    left: 0;
    width: 100%;
    justify-content: center;
    z-index: 2;
  }

  .SaveFilter__button_dropdown-arrow {
    img {
      filter: invert(1);
    }
  }
`
export const MobileFiltersContainer = styled.div`
  display: none;

  button:nth-child(2) {
    flex: 1;
    width: auto;
  }

  .SaveFilter__button {
    padding: 0.5rem 0.8rem;
    justify-content: center;
  }

  @keyframes rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .loading-svg {
    img {
      animation: rotate 3s linear infinite;
    }
  }

  .SaveFilter__button_dropdown {
    padding: 0.8rem 0.8rem !important;
  }

  @media screen and ${devices.mobile} {
    display: flex;
    flex: 1;
    gap: 0.5rem;
    justify-content: ${props => !!props.viewMode ? "space-between" : "flex-end"};
    margin-top: 0.75rem;
    margin-bottom: 0.75rem;
  }
`
export const ButtonsDropdownContainer = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  justify-content: center;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;

  .SaveFilter__button {
    padding: 0.5rem 0.8rem;
    justify-content: center;
    white-space: nowrap;
    width: 100%;
  }
`
