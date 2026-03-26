import React from "react";

import { Button, JbOptimisePromptContainer, Text, Title, Ul, Bullet } from "./styles";

import Icon from "../../../components/common/Icon";

const JbOptimisePrompt = () => {
  return (
    <JbOptimisePromptContainer>
      <Title>Optimise your Job description up-to 95% and watch your talent pool transform</Title>

      <Ul>
        <Text>
          <Bullet />
          Keyword-Rich Job Descriptions
        </Text>
        <Text>
          <Bullet />
          Highlight Company Culture and Values
        </Text>
        <Text>
          <Bullet />
          SEO-Friendly Content
        </Text>
        <Text>
          <Bullet />
          Incorporate Inclusive Language
        </Text>
        <Text>
          <Bullet />
          Clear and Concise Job Titles
        </Text>
      </Ul>
      <Button>
        <Icon name="optimiseWhite" alt="optimise" />
        Optimise your Job description
      </Button>
    </JbOptimisePromptContainer>
  );
};

export default JbOptimisePrompt;
