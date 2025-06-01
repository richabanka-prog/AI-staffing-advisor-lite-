import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from 'zustand/react/shallow';
import {
  isAfter,
  isSameDay,
  startOfMonth,
  subMonths
} from "date-fns";

import {
  JobQualityContainer,
  FiltersContainer,
  GroupFilter,
  ScoreContainer,
  BetaText,
  InfoContainer,
  Arrow,
  Link,
  InfoTitle,
  Header,
  ContentContainer,
  JobsContainer,
  HomeButtonLink,
  HomeButtomText,
  TitleContainer,
} from "./styles";

import Icon from "../../components/common/Icon";
import Title from "../../components/common/Title";
import SearchBox from "../../components/common/SearchBox";
import JobQualityWidget from "../../widgets/Programmatic/JobQualityWidget"
import JobDetails from "./JobDetails";
import ParameterVsScore from "./ParameterVsScore";
import Modal from "../../components/common/Modal";
import Dialog from "../../components/common/Dialog";
import JobOptimisation from "./JobOptimisation";
import GroupDropdown from "./GroupDropdown";
import ScoreModal from "./ScoreModal";

import {
  CAMPAIGN_GROUP,
  JOBGROUP_GROUP,
  JOBS_BREAKDOWN_JOB_TITLE_KEY,
  JOB_QUALITY_JOB_SCORE_CONFIG,
} from "./constants";
import {
  buildPayload,
  JOB_QUALITY_JOBS_AGGREGATED_WIDGET_IDENTIFIER,
  JOB_QUALITY_JOB_INSIGHTS_WIDGET_IDENTIFIER,
  JOB_QUALITY_SCORE_WIDGET_IDENTIFIER,
  parseJobInsights,
} from "./helpers";
import {
  LOOKER_FILTER_INITIAL_VALUES,
  LOOKER_FILTER_KEYS,
  MIXPANEL_ATTRIBUTES_KEY,
  UNIFIED_ANALYTICS_FEEDBACK_EMAIL,
} from "../../constants/AppConstants";
import useOnClickOutside from "../../utils/useOnClickOutside";
import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { PROGRAMMATIC_ROUTE } from "../../constants/AppRoutes";
import { useFetchProgrammaticWidgetData } from "../../api/programmatic";
import { parseDateToCurrentTimezone } from "../../utils/dateHelpers";

const ICON_STYLE = { cursor: "pointer" };

const GROUP_OPTIONS = [
  { id: 1, label: JOBGROUP_GROUP },
  { id: 2, label: CAMPAIGN_GROUP },
];

const BETA_TEXT = [
  "We are improving the way to score jobs quality. If you have any feedback to share, ",
  "Click here",
];

const JobQuality = () => {
  let navigate = useNavigate();
  let [searchParams] = useSearchParams();

  const { apiDashboards } = useGlobalDataStore(
    useShallow((state) => ({
      apiDashboards: state.apiDashboards,
    }))
  );

  const { setEmbedUrl, globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      setEmbedUrl: state.setEmbedUrl,
      globalFilters: state.globalFilters,
    }))
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState(GROUP_OPTIONS[0].label);
  const [isGroupDropdownOpen, toggleGroupDropdown] = useState(false);
  const [isJobExpanded, toggleJobExpansion] = useState(false);
  const [expandedJob, setExpandedJob] = useState(null);
  const [isGetScoreExpanded, toggleGetScore] = useState(false);
  const [scoreJob, setScoreJob] = useState(null);
  const [isBetaPopupExpanded, toggleBetaPopup] = useState(false);
  const popupRef = useRef(null);

  const combinedFilters = useMemo(() => {
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters;
    if (!Object.keys(filters || {})?.length) return LOOKER_FILTER_INITIAL_VALUES;
    let useOldNewTable = "OLD"
    const date = dateGlobal
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    return {
      ...filters,
      date: dateGlobal,
      useOldNewTable,
    };
  }, [globalFilters]);

  const {
    data: { data: { data: jobsAggregated = [] } = {} } = {},
    isLoading: isJobsAggregationLoading,
    isIdle: isJobsAggregationIdle,
  } = useFetchProgrammaticWidgetData(
    buildPayload({
      filters: { ...combinedFilters, groupFilter: groupFilter },
      widgetId: JOB_QUALITY_JOBS_AGGREGATED_WIDGET_IDENTIFIER,
      apiDashboards,
      addAdditionalFilters: true
    }),
  );

  const {
    data: { data: { data: jobScore = [] } = {} } = {},
    isLoading: isJobsScoreLoading,
    isIdle: isJobsScoreIdle,
  } = useFetchProgrammaticWidgetData(
    buildPayload({
      filters: combinedFilters,
      widgetId: JOB_QUALITY_SCORE_WIDGET_IDENTIFIER,
      apiDashboards,
      addAdditionalFilters: false
    }),
  );

  const {
    data: { data: { data: jobInsights = [] } = {} } = {},
    isLoading: isJobsInsightsLoading,
    isIdle: isJobsInsightsIdle,
  } = useFetchProgrammaticWidgetData(
    buildPayload({
      filters: combinedFilters,
      widgetId: JOB_QUALITY_JOB_INSIGHTS_WIDGET_IDENTIFIER,
      apiDashboards,
      addAdditionalFilters: false
    }),
  );

  const handleNavigateToHome = () => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    setEmbedUrl("")
    navigate({
      pathname: PROGRAMMATIC_ROUTE,
      search: urlSearchParams,
    });
  };

  const handleJobExpand = (job) => {
    setExpandedJob(job);
    toggleGetScore(false);
    toggleJobExpansion(true);
    Mixpanel.trackEvent('Job Details Page Opened', {
      Job:
        job?.[JOBS_BREAKDOWN_JOB_TITLE_KEY] || "",
    });
  };

  const handleGetScore = (job) => {
    setScoreJob(job);
    toggleGetScore(true);
  };

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    const {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: accountId = "",
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId = "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    } = params || {};
    if (!(accountId && subAccountId && clientId)) {
      handleNavigateToHome();
    }
  }, [searchParams]);

  useEffect(() => {
    Mixpanel.trackEvent("Detailed Insights Opened", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: 'Quality of jobs',
    });
  }, [])

  useOnClickOutside(popupRef, () => {
    toggleBetaPopup(false);
  });

  return (
    <JobQualityContainer>
      <Header>
        <HomeButtonLink>
          <Icon
            name="arrow-circle-left"
            onClick={handleNavigateToHome}
            style={{ cursor: "pointer" }}
          />{" "}
          <HomeButtomText onClick={handleNavigateToHome}>Home</HomeButtomText>
        </HomeButtonLink>
        <TitleContainer>
          <Title
            text={"Quality of jobs"}
            styles={{
              color: "var(--gray-900, #101828)",
              fontSize: "1.25rem",
              fontStyle: "normal",
              fontWeight: 600,
              lineHeight: "2.25rem",
            }}
          />
          <BetaText
            onClick={() => toggleBetaPopup(!isBetaPopupExpanded)}
          >
            beta
            <Icon name="info" alt="info" />
            {isBetaPopupExpanded && (
              <div ref={popupRef}>
                <InfoContainer>
                  <InfoTitle>Beta feature</InfoTitle>
                  {BETA_TEXT[0]}
                  <Link
                    href={`mailto:${UNIFIED_ANALYTICS_FEEDBACK_EMAIL}`}
                  >
                    {BETA_TEXT[1]}
                  </Link>
                </InfoContainer>
                <Arrow />
              </div>
            )}
          </BetaText>
        </TitleContainer>
      </Header>
      <ContentContainer>
        <JobsContainer>
          <FiltersContainer>
            <SearchBox
              placeholder={`Search ${groupFilter.toLocaleLowerCase()}`}
              value={searchQuery}
              className="Job-quality__SearchBox"
              onChange={setSearchQuery}
            />
            <GroupFilter
              onClick={() => toggleGroupDropdown(!isGroupDropdownOpen)}
            >
              <Icon name="group" alt="group by" style={ICON_STYLE} />
              {`Group by: ${groupFilter}`}
              {isGroupDropdownOpen && (
                <GroupDropdown
                  options={GROUP_OPTIONS}
                  selected={groupFilter}
                  className="JobQuality__Group-dropdown"
                  onSelect={(opt) => setGroupFilter(opt.label)}
                  onClose={() => {
                    toggleGroupDropdown(false);
                    setExpandedJob(null);
                  }}
                />
              )}
            </GroupFilter>
          </FiltersContainer>
          <JobDetails
            filters={combinedFilters}
            jobs={jobsAggregated?.filter((item) =>
              item[groupFilter]
                .toLocaleLowerCase()
                .includes(searchQuery.toLocaleLowerCase())
            )}
            type={groupFilter}
            isLoading={isJobsAggregationLoading || isJobsAggregationIdle}
            onGetScore={handleGetScore}
            onJobExpand={handleJobExpand}
          />
        </JobsContainer>
        <ScoreContainer>
          <JobQualityWidget
            config={{
              ...JOB_QUALITY_JOB_SCORE_CONFIG,
              showTitle: false,
              viewMore: false,
              showSubtitle: true,
            }}
            data={jobScore}
            isLoading={isJobsScoreLoading || isJobsScoreIdle}
          />
          <ParameterVsScore
            scores={parseJobInsights(jobInsights)}
            isLoading={isJobsInsightsLoading || isJobsInsightsIdle}
          />
        </ScoreContainer>
      </ContentContainer>
      {
        isJobExpanded && (
          <Modal onClose={() => toggleJobExpansion(false)}>
            <Dialog onClose={() => toggleJobExpansion(false)}>
              <JobOptimisation
                job={expandedJob}
                onClose={() => toggleJobExpansion(false)}
              />
            </Dialog>
          </Modal>
        )
      }
      {
        isGetScoreExpanded && (
          <ScoreModal
            job={scoreJob}
            onExpand={handleJobExpand}
            onClose={() => toggleGetScore(false)}
          />
        )
      }
    </JobQualityContainer>
  );
};

export default JobQuality;
