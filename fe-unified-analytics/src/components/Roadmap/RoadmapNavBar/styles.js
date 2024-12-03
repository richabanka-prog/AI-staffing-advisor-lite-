import styled from "styled-components";
import { devices } from "../../../constants/AppConstants";

export const RoadmapNavBarContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  padding-left: 2rem;

  @media screen and ${devices.mobile} {
    display: none;
  }
`;

export const RoadmapNavBarHeader = styled.span`
  font-size: 20px;
  font-weight: 600;
  color: #ffffff;
`;

export const RoadmapIframeBackButton = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const RoadmapIframeBackButtonText = styled.span`
  font-size: 16px;
  font-weight: 500;
  color: #ffffff;
  line-height: 24px;
` 