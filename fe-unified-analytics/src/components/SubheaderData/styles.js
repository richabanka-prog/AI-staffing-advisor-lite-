import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const SubheaderDataContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: #f7fafc;
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.03);

  @media screen and ${devices.tablet} {
    overflow-x: scroll;
    scrollbar-width: thin; /* For Firefox */
    scrollbar-color: transparent transparent; /* For Firefox */

    /* For WebKit browsers (Chrome, Safari) */
    ::-webkit-scrollbar {
      width: 6px; /* Adjust the width as needed */
    }

    ::-webkit-scrollbar-thumb {
      background-color: transparent; /* Hide scrollbar thumb */
    }
  }
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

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
    margin: 0;
  }
`;

export const SubheaderDataDiv = styled.div`
  height: 2rem;
  text-align: center;
  display: flex;
  align-items: center;
  padding-left: 1.5rem;
  padding-right: 1.5rem;

  &:first-child {
    border-left: 1px solid #cbd5e0;
  }

  &:not(:first-child) {
    padding-left: 0;
  }

  &.first-child {
    border-left: 1px solid #cbd5e0;
    padding-left: 2.3rem;
  }

  @media screen and ${devices.tablet} {
    display: flex;
    flex-direction: column;
    height: auto;

    &.first-child {
      padding-left: 1.5rem;
    }
  }
`;

export const SubheaderDataLabel = styled.span`
  font-weight: 400;
  font-size: 0.9rem;
  line-height: 1.25rem;
  color: #4b5563;

  @media screen and ${devices.tablet} {
    width: max-content;
  }
`;

export const SubheaderDataValue = styled.span`
  margin-left: 0.7rem;
  font-weight: 600;
  font-size: 0.9rem;
  line-height: 1.25rem;
  color: #161e2e;
`;

export const SubheaderDataContainerDiv = styled.div`
  display: contents;
`;
