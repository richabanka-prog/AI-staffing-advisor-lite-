import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import Icon from "../Icon";

import { CopilotPromptsContainer, List, PromptChip, IconWrap } from "./styles";

import { useGlobalFiltersStore } from "../../../stores/global";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const PROMPTS = {
  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: [
    "How did my programmatic performance change this week across clients?",
    "Which clients are performing best this period?",
    "How is spend tracking across my clients this period?",
    "Which clients have seen the biggest drop in applications?",
  ],
  [GLOBAL_FILTER_KEYS.CLIENT_ID]: [
    "How did my programmatic performance change this week?",
    "What's working best in my current campaigns?",
    "How is my spend tracking against my budget?",
    "Where is my spend not converting to applications?",
  ],
  [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: [
    "How did this campaign perform this week?",
    "Which job groups are driving the most applications in this campaign?",
    "Is this campaign pacing within budget?",
    "Which job groups in this campaign need attention?",
  ],
  [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: [
    "How is this job group performing this week?",
    "How does this job group compare to similar jobs?",
    "How much of my budget is this job group consuming?",
    "Why are applications dropping for this job group?",
  ],
};

const CopilotPrompts = ({ onPromptClick }) => {
  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const prompts = useMemo(() => {
    if (!!globalFilters[GLOBAL_FILTER_KEYS.JOB_GROUP_ID]) {
      return PROMPTS[GLOBAL_FILTER_KEYS.JOB_GROUP_ID];
    } else if (!!globalFilters[GLOBAL_FILTER_KEYS.CAMPAIGN_ID]) {
      return PROMPTS[GLOBAL_FILTER_KEYS.CAMPAIGN_ID];
    } else if (!!globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID]) {
      return PROMPTS[GLOBAL_FILTER_KEYS.CLIENT_ID];
    } else {
      return PROMPTS[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
    }
  }, [globalFilters]);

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
