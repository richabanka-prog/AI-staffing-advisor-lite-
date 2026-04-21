import Icon from "../Icon";
import { CopilotPromptsContainer, List, PromptChip, IconWrap } from "./styles";

const DEFAULT_PROMPTS = [
  "Why did CPC increase this week?",
  "What are my top performing campaigns?",
  "Is my spend aligned with budget?",
  "Why are apply starts dropping?",
];

const CopilotPrompts = ({ prompts = DEFAULT_PROMPTS, onPromptClick }) => {
  return (
    <CopilotPromptsContainer>
      <List role="list" aria-label="Suggested prompts">
        {prompts.map((item, index) => (
          <PromptChip key={`${item}-${index}`} type="button" onClick={() => onPromptClick(item)}>
            <IconWrap aria-hidden>
              <Icon name="ai-large" width="14" height="14" style={{ filter: "brightness(2)" }} />
            </IconWrap>
            {item}
          </PromptChip>
        ))}
      </List>
    </CopilotPromptsContainer>
  );
};

export default CopilotPrompts;
