import { useState } from "react";

import {
  AccordionContainer,
  Header,
  HeaderWrapper,
  IconContainer,
  TitleContainer,
  Subtitle,
  ExpandCollapseButton,
} from "./styles";

import Icon from "../Icon";
import Title from "../Title";

const Accordian = ({ title, subtitle, icon, children }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <AccordionContainer>
      <Header onClick={() => setIsExpanded(!isExpanded)}>
        <HeaderWrapper>
          <IconContainer>
            <Icon name={icon} />
          </IconContainer>
          <TitleContainer>
            <Title text={title} />
            {!!subtitle && <Subtitle>{subtitle}</Subtitle>}
          </TitleContainer>
        </HeaderWrapper>
        <ExpandCollapseButton>
          <Icon
            name="chevron-down"
            style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)" }}
          />
        </ExpandCollapseButton>
      </Header>
      {isExpanded && children}
    </AccordionContainer>
  );
};

export default Accordian;
