import React from "react";
import {
  PromoContainer,
  ContentSection,
  PreviewSection,
  NewBadge,
  HeaderSection,
  Title,
  Subtitle,
  FeaturesContainer,
  FeatureItem,
  FeatureIconWrapper,
  FeatureContent,
  FeatureTitle,
  FeatureExample,
  CloseButton,
} from "./styles";

import Button from "../common/Button";
import Icon from "../common/Icon";

import { FEATURES } from "./helpers";


const CopilotPromo = ({
  onAskCopilot,
  onClose,
}) => {
  return (
    <PromoContainer>
      {onClose && (
        <CloseButton onClick={onClose} aria-label="Close">
          <Icon name="close" width="12" height="12" style={{ cursor: 'pointer' }} />
        </CloseButton>
      )}

      <ContentSection>
        <NewBadge>
          <Icon name="ai-outline-blue" />
          New
        </NewBadge>

        <HeaderSection>
          <Title>Ask Joveo: Your AI analytics assistant</Title>
          <Subtitle>
            Get instant answers and insights without leaving your dashboard.
          </Subtitle>
        </HeaderSection>

        <FeaturesContainer>
          {
            FEATURES.map((feature, index) => (
              <FeatureItem key={index}>
                <FeatureIconWrapper
                  bgColor={feature.bgColor}
                >
                  <Icon name={feature.icon} width="20" height="20" />
                </FeatureIconWrapper>
                <FeatureContent>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureExample>{feature.example}</FeatureExample>
                </FeatureContent>
              </FeatureItem>
            ))
          }
        </FeaturesContainer>
        <Button text="Ask Joveo" type="submit" onClick={onAskCopilot} style={{ marginTop: "1rem" }} />
      </ContentSection>

      <PreviewSection>
        <Icon name="copilot_promo" type="gif" width="100%" height="100%" />
      </PreviewSection>
    </PromoContainer>
  );
};

export default CopilotPromo;
