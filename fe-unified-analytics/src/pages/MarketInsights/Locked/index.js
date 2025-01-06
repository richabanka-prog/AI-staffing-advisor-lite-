import React from 'react';

import {
  LockedContainer,
  TextContainer,
  Title,
  Text,
  ImageContainer
} from './styles';

import { getImageUrl } from '../../../constants/ApiRoutes';

const UNLOCK_TITLE = "Unlock premium access"
const UNLOCK_TEXT_1 = "Elevate your recruitment strategy with our advanced Competitor Insights feature. Gain a comprehensive view of your competitors' performance and stay ahead."
const UNLOCK_TEXT_2 = "Interested? Contact your account manager, and our team will reach out!"

const LOCKED_TITLE = "Select a specific client to view insights"
const LOCKED_TEXT = "This page provides insights tailored to specific clients, helping you understand their competitive landscape.."

const COMPETITOR_INSIGHTS_BANNER = "Competitor_insights.png"

const Locked = ({ type = "unlock" }) => {
  return (
    <LockedContainer>
      {
        type === "unlock" ? (
          <TextContainer>
            <Title>{UNLOCK_TITLE}</Title>
            <Text>{UNLOCK_TEXT_1}</Text>
            <Text>{UNLOCK_TEXT_2}</Text>
          </TextContainer>
        ) : (
          <TextContainer>
            <Title>{LOCKED_TITLE}</Title>
            <Text>{LOCKED_TEXT}</Text>
          </TextContainer>
        )
      }
      <ImageContainer>
        <img src={getImageUrl(COMPETITOR_INSIGHTS_BANNER)} alt="competitor insights" />
      </ImageContainer>
    </LockedContainer>
  );
}

export default Locked;
