import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const SaveFiltersContainer = styled.div`
  position: relative;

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
export const Button = styled.button`
  background: #313A7CB5;
  color: #E8EAF6;
  font-size: 0.9rem;
  font-weight: 500;
  border-radius: 1.9rem;
  padding: 0.5rem 0.8rem;
  justify-content: center;
  align-items: center;
  border: none;
  cursor: pointer;
  display: flex;
  gap: 0.7rem;
  align-items: center;

  &:hover {
    box-shadow: 0 2px 5px 0 rgba(0, 0, 0, 0.26);
    transition: box-shadow 0.3s;
    transform: scale(${(props) => (props.disabled ? "1" : "1.02")});
  }
`