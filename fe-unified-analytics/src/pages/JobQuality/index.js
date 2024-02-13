import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
  JobQualityContainer,
  HeaderContainer,
  HomeButtonLink,
  HomeButtomText,
  FiltersContainer,
  GroupFilter,
  ContentContainer,
  ScoreContainer
} from "./styles";

import Icon from "../../components/common/Icon";
import Title from "../../components/common/Title";
import SearchBox from "../../components/common/SearchBox";
import JobQualityWidget from "../../widgets/JobQualityWidget"
import JobDetails from "./JobDetails";
import ParameterVsScore from "./ParameterVsScore";
import Modal from "../../components/common/Modal";
import Dialog from "../../components/common/Dialog";
import JobOptimisation from "./JobOptimisation";
import GroupDropdown from "./GroupDropdown";
import ScoreModal from "./ScoreModal";

import { JOB_QUALITY_CONFIG } from "../../constants/config/JobQuality";
import {
  useFetchJobInsights,
  useFetchJobsAggregated,
  useFetchJobsOverview
} from "../../api/jobs";
import {
  AGGREGATED_TYPE,
  CAMPAIGN_GROUP,
  INSIGHTS_TYPE,
  JOBGROUP_GROUP,
  JOBS_API_CONFIG,
  JOB_AGGREGATED_CAMPAIGN_FIELD,
  JOB_AGGREGATED_JOBGROUP_FIELD,
  SCORE_TYPE,
} from "./constants";
import {
  buildPayload,
  parseFilters,
  parseJobInsights,
  parseJobScore
} from "./helpers";
import {
  LOOKER_FILTER_INITIAL_VALUES,
  LOOKER_FILTER_KEYS
} from "../../constants/AppConstants";

const GROUP_OPTIONS = [
  { id: 1, label: JOBGROUP_GROUP },
  { id: 2, label: CAMPAIGN_GROUP }
]

const JobQuality = () => {
  let navigate = useNavigate();
  let [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("")
  const [groupFilter, setGroupFilter] = useState(GROUP_OPTIONS[0].label)
  const [isGroupDropdownOpen, toggleGroupDropdown] = useState(false)
  const [isJobExpanded, toggleJobExpansion] = useState(false)
  const [expandedJob, setExpandedJob] = useState(null)
  const [isGetScoreExpanded, toggleGetScore] = useState(false)
  const [scoreJob, setScoreJob] = useState(null)

  const filters = useMemo(() => {
    const params = Object.fromEntries([...searchParams])
    if (!Object.entries(params || {})?.length) return LOOKER_FILTER_INITIAL_VALUES
    return params
  }, [searchParams])

  const {
    data: { data: jobsAggregated = [] } = {},
    isLoading: isJobsAggregationLoading,
  } = useFetchJobsAggregated(
    buildPayload(
      filters,
      JOBS_API_CONFIG[AGGREGATED_TYPE][groupFilter]
    ),
    parseFilters(
      filters,
      JOBS_API_CONFIG[AGGREGATED_TYPE][groupFilter]?.FIELDS
    )
  );

  const {
    data: { data: jobScore = [] } = {},
    isLoading: isJobsScoreLoading,
  } = useFetchJobsOverview(
    buildPayload(
      filters,
      JOBS_API_CONFIG[SCORE_TYPE]
    ),
    parseFilters(
      filters,
      JOBS_API_CONFIG.SCORE.FIELDS
    )
  );

  const {
    data: { data: jobInsights = [] } = {},
    isLoading: isJobsInsightsLoading,
  } = useFetchJobInsights(
    buildPayload(
      filters,
      JOBS_API_CONFIG[INSIGHTS_TYPE]
    ),
    parseFilters(
      filters,
      JOBS_API_CONFIG.INSIGHTS.FIELDS
    )
  );

  const handleNavigateToHome = () => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: "/",
      search: urlSearchParams,
    });
  };

  const handleJobExpand = (job) => {
    setExpandedJob(job)
    toggleGetScore(false)
    toggleJobExpansion(true)
  }

  const handleGetScore = (job) => {
    console.log({ job })
    setScoreJob(job)
    toggleGetScore(true)
  }

  const searchColumn = groupFilter === JOBGROUP_GROUP ? JOB_AGGREGATED_JOBGROUP_FIELD : JOB_AGGREGATED_CAMPAIGN_FIELD

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    const {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    } = params || {};
    if (!(agencyId && clientId)) {
      handleNavigateToHome()
    }
  }, [searchParams])

  return (
    <JobQualityContainer>
      <ContentContainer>
        <HeaderContainer>
          <HomeButtonLink onClick={handleNavigateToHome}>
            <Icon
              name="arrow-circle-left"
              style={{ cursor: "pointer" }}
            />{" "}
            <HomeButtomText>Home</HomeButtomText>
          </HomeButtonLink>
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
        </HeaderContainer>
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
            <Icon name="group" alt="group by" />
            {`Group by: ${groupFilter}`}
            {
              isGroupDropdownOpen && (
                <GroupDropdown
                  options={GROUP_OPTIONS}
                  selected={groupFilter}
                  className="JobQuality__Group-dropdown"
                  onSelect={(opt) => setGroupFilter(opt.label)}
                  onClose={() => {
                    toggleGroupDropdown(false)
                    setExpandedJob(null)
                  }}
                />
              )
            }
          </GroupFilter>
        </FiltersContainer>
        <JobDetails
          jobs={jobsAggregated?.filter(item => item[searchColumn].toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase()))}
          filters={filters}
          type={groupFilter}
          isLoading={isJobsAggregationLoading}
          onGetScore={handleGetScore}
          onJobExpand={handleJobExpand}
        />
      </ContentContainer>
      <ScoreContainer>
        <JobQualityWidget
          config={{ ...JOB_QUALITY_CONFIG, showTitle: false, viewMore: false, showSubtitle: true }}
          data={parseJobScore(jobScore)}
          isLoading={isJobsScoreLoading}
        />
        <ParameterVsScore
          scores={parseJobInsights(jobInsights)}
          isLoading={isJobsInsightsLoading}
        />
      </ScoreContainer>
      {
        isJobExpanded && (
          <Modal onClose={() => toggleJobExpansion(false)}>
            <Dialog onClose={() => toggleJobExpansion(false)}>
              <JobOptimisation
                job={expandedJob}
                filters={filters}
                type={groupFilter}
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
