import { useShallow } from "zustand/react/shallow";

import { SettingsContainer } from "./styles";

import RiskScoreThresholds from "./components/RiskScoreThresholds";

import { useGlobalFiltersStore } from "../../../../stores/global";
import { useFetchPredictiveAnalyticsClientSettings } from "../../../../api/predictiveAnalytics";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import Accordian from "../../../../components/common/Accordian";
import RiskInsights from "./components/RiskInsights";
import WithdrawalInsights from "./components/WithdrawalInsights";
import RecruiterOverloadInsights from "./components/RecruiterOverloadInsights";
import QuickWinInsights from "./components/QuickWinInsights";


const Settings = () => {
  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const {
    data: { data: { data: settings = [] } = {} } = {},
    isLoading: isSettingsLoading
  } = useFetchPredictiveAnalyticsClientSettings(
    {
      [LOOKER_FILTER_KEYS.CLIENT_ID]: globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID],
    }
  );

  return (
    <SettingsContainer>
      <Accordian
        title="Risk Score Thresholds"
        icon="warning"
        subtitle="Configure the value ranges for each risk score band (0.0 - 1.0 scale)"
      >
        <RiskScoreThresholds />
      </Accordian>
      <Accordian
        title="Fill probability Thresholds"
        icon="target"
        subtitle="Configure the value ranges for each fill probability band (0.0 - 1.0 scale)"
      >
        <RiskScoreThresholds />
      </Accordian>
      <Accordian
        title="Health status Thresholds"
        icon="target"
        subtitle="Configure score breakpoints for each health status(0.0 to 1.0)"
      >
        <RiskScoreThresholds />
      </Accordian>
      <Accordian
        title="Quick win insights"
        icon="target"
        subtitle="Configure thresholds for identifying quick wins."
      >
        <QuickWinInsights />
      </Accordian>
      <Accordian
        title="Risk insights"
        icon="warning"
        subtitle="Define thresholds for identifying high-risk job portfolios."
      >
        <RiskInsights />
      </Accordian>
      <Accordian
        title="Withdrawal insights"
        icon="bounce"
        subtitle="Set the threshold for detecting significant job withdrawal rates."
      >
        <WithdrawalInsights />
      </Accordian>
      <Accordian
        title="Recruiter overload insights"
        icon="person"
        subtitle="Configure parameters for detecting recruiter workload and potential overload."
      >
        <RecruiterOverloadInsights />
      </Accordian>
    </SettingsContainer>
  );
};

export default Settings; 