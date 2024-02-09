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
  padding: 0rem 1rem 0.8rem 1rem;
`;

export const LegendsContainer = styled.div`
  display: flex;
  margin-bottom: 0.75rem;
  padding-left: 1rem;
  padding-right: 1rem;

  .legend-div {
    display: flex;
    align-items: center;
    margin-right: 0.9rem;
  }

  .legend-row {
    display: flex;
    gap: 1rem;
  }

  .legend-color-span {
    width: 10px;
    height: 4px;
    display: block;
  }

  .legend-text {
    margin-left: 0.5rem;
    color: var(--gray-600, #475467);
    font-size: 0.9rem;
    font-style: normal;
    font-weight: 400;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    word-break: break-all;
  }

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      flex-wrap: wrap;

      .legend-div {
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
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  word-break: break-all;

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      margin-top: 0.3rem;
    `}
`;
