import styled from "styled-components";

export const PromoContainer = styled.div`
  display: flex;
  background: #ffffff;
  border-radius: 1rem;
  overflow: hidden;
  position: relative;
`;

export const ContentSection = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;

export const PreviewSection = styled.div`
  flex: 0 0 320px;
  z-index: 1;

  img {
    height: 100%;
  }
`;

export const NewBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(90deg, #EAEDFC 0%, #FAEFFF 100%);
  color: #3D5AFE;
  padding: 0.5rem 1rem;
  border-radius: 1rem;
  font-size: 0.9rem;
  font-weight: 400;
  width: fit-content;
`;

export const HeaderSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Title = styled.h2`
  font-size: 1.2rem;
  font-weight: 600;
  color: #3D4759;
`;

export const Subtitle = styled.p`
  font-size: 0.9rem;
  color: #3D4759;
  font-weight: 400;
`;

export const FeaturesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

export const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
`;

export const FeatureIconWrapper = styled.div`
  border-radius: 0.5rem;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(props) => props.bgColor || "#EEF2FF"};
`;

export const FeatureContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const FeatureTitle = styled.span`
  font-size: 1rem;
  font-weight: 600;
  color: #3D4759;
`;

export const FeatureExample = styled.span`
  font-size: 0.9rem;
  font-style: italic;
  color: #3D4759;
  font-weight: 400;
  font-family: "San Francisco Italic";
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  z-index: 2;

  img {
    filter: invert(0.5);
    margin-top: 2px;
  }

  &:hover {
    background: rgba(255, 255, 255, 1);
  }
`;
