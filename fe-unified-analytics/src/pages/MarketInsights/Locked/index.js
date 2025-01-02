import React from 'react';

import {
  LockedContainer,
  Title,
  Text
} from './styles';

const UNLOCK_TITLE = "Unlock premium access"
const UNLOCK_TEXT_1 = "Elevate your recruitment strategy with our advanced Competitor Insights feature. Gain a comprehensive view of your competitors' performance and stay ahead."
const UNLOCK_TEXT_2 = "Interested? Contact your account manager, and our team will reach out!"

const LOCKED_TITLE = "Select a specific client to view insights"
const LOCKED_TEXT = "This page provides insights tailored to specific clients, helping you understand their competitive landscape.."

const Locked = ({ type = "unlock" }) => {
  return (
    <LockedContainer>
      {
        type === "unlock" ? (
          <>
            <Title>{UNLOCK_TITLE}</Title>
            <Text>{UNLOCK_TEXT_1}</Text>
            <Text>{UNLOCK_TEXT_2}</Text>
          </>
        ) : (
          <>
            <Title>{LOCKED_TITLE}</Title>
            <Text>{LOCKED_TEXT}</Text>
          </>
        )
      }
    </LockedContainer>
  );
}

export default Locked;
