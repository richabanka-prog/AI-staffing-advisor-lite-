import styled from "styled-components";
import { devices, SIZES } from "../../constants/AppConstants";

export const ProgrammaticContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow-x: hidden;

  .embeddedDashboard {
    height: ${(props) =>
      props.isCurrentDashboardUADashboard
        ? "calc(100vh - 15rem)"
        : "calc(100vh - 3.5rem)"};
    width: calc(100% + 3rem);
    margin: 0 1.5rem 0 -1.5rem;
  }

  #looker-dashboard {
    background: #f5f5f5;
  }

  body {
    overflow: hidden;
  }

  .AdvancedFilters_Main {
    padding: 1.2rem 2.3rem;
  }

  .SearchFilter {
    top: 2.5rem !important;
  }

  .ExtendedFilter {
    top: 2.5rem !important;
  }

  .Multiselect {
    top: 4rem !important;
  }

  @media screen and ${devices.tablet} {
    .embeddedDashboard {
      width: 100%;
      height: ${(props) =>
        props.isCurrentDashboardUADashboard
          ? "calc(100vh - 19rem)"
          : "calc(100vh - 3.5rem)"};
      margin: 0 0.75rem 0 0;
    }

    .SearchFilter {
      top: 2.5rem !important;
    }

    .ExtendedFilter {
      top: 2.5rem !important;
    }

    .Multiselect {
      top: 2.5rem !important;
    }

    .AdvancedFilters_Main {
      padding: 0.2rem 1.3rem;
    }
  }

  @media only screen and (min-width: ${SIZES.TABLET}) and (max-width: 1215px) {
    .embeddedDashboard {
      width: 100%;
      height: calc(-13rem + 100vh);
      margin: 0px 0.75rem 0px 0px;
    }

    .SearchFilter {
      top: 2.5rem !important;
    }

    .ExtendedFilter {
      top: 2.5rem !important;
    }

    .Multiselect {
      top: 2.5rem !important;
    }

    .AdvancedFilters_Main {
      padding: 0.2rem 1.3rem;
    }
  }
`;
export const EmptyContainer = styled.div`
  height: 90vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;
