import React from 'react';

import {
  ButtonsContainer,
  Wrapper,
  HeroContainer,
  ContentContainer,
  EntityText,
  HeroText,
  ImageContainer,
  Subtext,
  TextContainer,
  Title,
  UpgradeContainer,
  ContentTextContainer,
  VideoContainer
} from './styles';
import cs from "../../assets/logos/cs_example.png"
import vid from "../../assets/logos/CS_marketing.gif"

import Icon from '../../components/common/Icon';
import Button from '../../components/common/Button';

const Upgrade = () => {
  return (
    <UpgradeContainer>
      <Wrapper>
        <HeroContainer>
          <TextContainer>
            <Title>
              <Icon height="24" width="24" name="premium" alt="premium" />
              Unlock analytics
            </Title>
            <EntityText>for <strong>Allied Health Services</strong> with our</EntityText>
            <HeroText>Hyper Personalized and Dynamic Career Sites That Let Your Brand Personality Shine Through</HeroText>
            <Subtext>Make your career site experience personal. Give job seekers relevant, up-to-date information about your brand and values. Real time tracking and analytics to improve engagement and conversion.</Subtext>
            <ButtonsContainer>
              <Button type="submit" text="Contact sales" />
              <Button text="See it all in action" icon="cpc" />
            </ButtonsContainer>
          </TextContainer>
          <ImageContainer>
            <img src={cs} alt="cs" />
          </ImageContainer>
        </HeroContainer>
        <ContentContainer>
          <ContentTextContainer>
            <HeroText>Personalise the experience</HeroText>
            <Subtext>It’s time to make a career site that your candidates ❤️ and your competitors envy, without spending months on end or half your employer branding budget. One that enables you to rock those talent sourcing goals.</Subtext>
          </ContentTextContainer>
          <VideoContainer>
            <img src={vid} alt="cs" />
          </VideoContainer>
        </ContentContainer>
      </Wrapper>
    </UpgradeContainer >
  );
}

export default Upgrade;
