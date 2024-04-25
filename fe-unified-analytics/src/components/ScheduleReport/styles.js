import styled from "styled-components";

export const ScheduleReportContainer = styled.div`
  display: flex;
  flex: 1;

  .Schedule__button {
    padding: 0.5rem 0.8rem;
    justify-content: center;
    white-space: nowrap;
    flex: 1;
  }

  .Report__button-arrow {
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

  .Report__button_dropdown-arrow {
    img {
      filter: invert(1);
    }
  }

  .SaveFilterModal {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`
