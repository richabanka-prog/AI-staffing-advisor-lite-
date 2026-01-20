import React from "react";

import {
  CardContainer,
  LeftSection,
  RightSection,
  Subheading,
  ValueRow,
  Value,
  SubtextContainer,
  Subtext,
  GraphImage,
} from "./styles";

import Icon from "../../../../../components/common/Icon";

const Card = ({
  subheading,
  value,
  subtext,
  changeIcon,
  graphImage,
  graphComponent,
}) => {
  const hasSubtext = subtext || changeIcon;

  // Render graph - either component or image
  const renderGraph = () => {
    if (graphComponent) {
      const GraphComponent = graphComponent;
      return <GraphComponent width={80} height={20} />;
    } else if (graphImage) {
      return (
        <GraphImage 
          src={graphImage} 
          alt={subheading || "graph"}
          width={80}
          height={20}
        />
      );
    }
    return null;
  };

  return (
    <CardContainer>
      <LeftSection>
        <Subheading>{subheading}</Subheading>
        <ValueRow>
          <Value>{value}</Value>
          {hasSubtext && (
            <SubtextContainer>
              {changeIcon && (
                <Icon 
                  name={changeIcon} 
                  height={12} 
                  width={12}
                  style={{ 
                    color: '#718096',
                    transform: changeIcon === 'arrow-down-solid' ? 'rotate(180deg)' : 'none'
                  }}
                />
              )}
              {subtext && <Subtext>{subtext}</Subtext>}
            </SubtextContainer>
          )}
        </ValueRow>
      </LeftSection>
      <RightSection>
        {renderGraph()}
      </RightSection>
    </CardContainer>
  );
};

export default Card;

