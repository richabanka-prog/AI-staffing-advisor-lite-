import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../constants/AppConstants";

export const ViewMoreFullPageContainer = styled.div``;

export const HeaderContainer = styled.div`
  margin-left: 1.2rem;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      margin-top: 1rem;
    `}
`;

export const HomeButtonLink = styled.div`
  display: flex;
  margin-bottom: 1rem;
  margin-left: -0.3rem;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: none;
    `}
`;

export const HomeButtomText = styled.div`
  color: var(--indigo-800, #283593);
  font-size: 0.9rem;
  font-style: normal;
  font-weight: 600;
  line-height: 1.25rem;
  margin-left: 0.25rem;
  cursor: pointer;
`;

export const TitleContainer = styled.div`
  display: flex;

  img {
    display: none;
  }

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      img {
        display: block;
      }
    `}
`;
