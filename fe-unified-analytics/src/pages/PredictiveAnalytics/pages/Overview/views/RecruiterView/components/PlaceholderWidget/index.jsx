import React from "react";
import styled from "styled-components";

const WidgetContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.5rem;
`;

const PlaceholderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #999;
  font-size: 14px;
`;

const PlaceholderWidget = ({ title }) => {
  return (
    <WidgetContainer>
      <Title>{title}</Title>
      <PlaceholderContent>
        Coming soon...
      </PlaceholderContent>
    </WidgetContainer>
  );
};

export default PlaceholderWidget;

