import React from "react";
import {
  Container,
  Header,
  ActionRequired,
  RiskLevel,
  RiskInfo,
  ProgressBarContainer,
  ProgressBar,
  PageCount,
  RiskLevelText,
  RiskDescription,
} from "./styles";
import Title from "../../../../../components/common/Title";

const PageAnalysisWidget = ({ data, setChangeFilter, setScrollToBottom }) => {
  return (
    <Container>
      <Header>
        <Title text="Orphaned Page Analysis" />
        <ActionRequired>Action Required</ActionRequired>
      </Header>
      {data.map((item, index) => (
        <RiskLevel key={index}>
          <RiskInfo>
            <RiskLevelText>{item.riskLevel}</RiskLevelText>
            <PageCount
              color={item.color}
              style={{ cursor: "pointer" }}
              onClick={() => {
                if (index === 0) {
                  setChangeFilter(true);
                  setScrollToBottom(true);
                }
              }}
            >
              {item.count} Page{item.count > 1 ? "s" : ""}
            </PageCount>
          </RiskInfo>
          <ProgressBarContainer>
            <ProgressBar color={item.color} width={item.count + 10} />
          </ProgressBarContainer>
          <RiskDescription>{item.description}</RiskDescription>
        </RiskLevel>
      ))}
    </Container>
  );
};

export default PageAnalysisWidget;
