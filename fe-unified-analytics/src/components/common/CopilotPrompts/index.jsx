import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import Icon from "../Icon";

import { CopilotPromptsContainer, List, PromptChip, IconWrap } from "./styles";

import { useGlobalFiltersStore } from "../../../stores/global";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const PROMPTS = {
  [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: [
    "How did my clients perform this week?",
    "Which clients are driving the most applications?",
    "Which clients have the lowest click to apply conversion?",
  ],
  [GLOBAL_FILTER_KEYS.CLIENT_ID]: [
    "How did my hiring funnel perform this week?",
    "Which campaigns are driving the most applications?",
    "Where am I seeing the biggest drop in conversions?",
  ],
  [GLOBAL_FILTER_KEYS.CAMPAIGN_ID]: [
    "How did this campaign perform this week?",
    "Which job groups have the best conversion in this campaign?",
    "Which job groups are underperforming this week?",
  ],
  [GLOBAL_FILTER_KEYS.JOB_GROUP_ID]: [
    "How did this job group perform this week?",
    "Which jobs are getting the most applications?",
    "Which jobs have the highest cost per application?",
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
