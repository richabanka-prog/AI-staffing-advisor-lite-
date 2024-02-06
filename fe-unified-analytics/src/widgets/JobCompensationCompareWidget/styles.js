import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../constants/AppConstants";

export const JobCompensationCompareContainer = styled.div`
  background: #ffffff;
  border-radius: 0.5rem;
  padding: 0rem;
  position: relative;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const HeaderContainer = styled.div`
  width: 100%;
  padding: 0.8rem 1rem 0.8rem;
`;

export const LegendsContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 0.75rem;

  .legend-div {
    display: flex;
    align-items: center;
    margin-right: 0.9rem;
  }

  .legend-color-span {
    width: 10px;
    height: 4px;
    display: block;
  }

  .legend-text {
    margin-left: 0.5rem;
    color: var(--gray-600, #475467);
    font-size: 1rem;
    font-style: normal;
    font-weight: 400;
  }

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.TABLET &&
    css`
      flex-wrap: wrap;

      .legend-div {
        width: 50%;
        justify-content: center;
        margin-right: 0rem;
      }
    `}
`;

export const SubText = styled.p`
  color: var(--plain-gray-500, #6b7280);
  font-size: 1rem;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  margin-top: 0.6rem;
`;
