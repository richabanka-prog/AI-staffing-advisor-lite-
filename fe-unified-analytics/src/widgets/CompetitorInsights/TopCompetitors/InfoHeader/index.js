import React, { useState } from 'react';

import {
  InfoHeaderContainer,
  IconContainer,
  InfoContainer,
  Arrow,
  Title
} from './styles'

import Icon from '../../../../components/common/Icon';

const InfoHeader = ({ title, infoText }) => {
  const [isInfoHovering, toggleHovering] = useState(false);

  return (
    <InfoHeaderContainer>
      <Title>{title}</Title>
      {
        !!infoText && (
          <IconContainer>
            <Icon
              name="info"
              onMouseEnter={() => toggleHovering(true)}
              onMouseLeave={() => toggleHovering(false)}
              height="18"
              width="18"
              style={{ cursor: "pointer", paddingTop: "0.1rem" }}
            />
            {
              isInfoHovering && (
                <>
                  <InfoContainer>
                    {infoText || ""}
                  </InfoContainer>
                  <Arrow />
                </>
              )
            }
          </IconContainer>
        )
      }
    </InfoHeaderContainer>
  );
}

export default InfoHeader;
