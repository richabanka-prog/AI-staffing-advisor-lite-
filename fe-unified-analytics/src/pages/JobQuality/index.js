import React, { useState } from "react";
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
import Group from "../../assets/icons/group.svg"

import Icon from "../../components/common/Icon";
import Title from "../../components/common/Title";
import SearchBox from "../../components/common/SearchBox";
import JobQualityWidget from "../../widgets/JobQualityWidget"
import Dropdown from "../../components/common/Dropdown";
import JobDetails from "./JobDetails";
import ScoreIndicatorBar from "./ScoreIndicatorBar";
import ParameterVsScore from "./ParameterVsScore";
import Modal from "../../components/common/Modal";
import Dialog from "../../components/common/Dialog";
import JobOptimisation from "./JobOptimisation";
import GroupDropdown from "./GroupDropdown";

const GROUP_OPTIONS = [
  { id: 1, label: "Jobgroup" },
  { id: 2, label: "Campaign" }
]

const PARAM_VS_SCORE = [
  { parameter: "Work flexibility", score: "high" },
  { parameter: "SEO friendly", score: "low" },
  { parameter: "Work flexibility", score: "medium" },
  { parameter: "Roles and responsibilities", score: "medium" },
  { parameter: "Qualifications", score: "high" },
  { parameter: "Location", score: "low" },
  { parameter: "Job title", score: "low" },
  { parameter: "Company information", score: "high" },
  { parameter: "Benefits", score: "medium" },
]

const JobQuality = ({

}) => {
  let navigate = useNavigate();
  let [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("")
  const [groupFilter, setGroupFilter] = useState(GROUP_OPTIONS[0].label)
  const [isGroupDropdownOpen, toggleGroupDropdown] = useState(false)
  const [isJobExpanded, toggleJobExpansion] = useState(false)

  const handleNavigateToHome = () => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: "/",
      search: urlSearchParams,
    });
  };

  const handleJobExpand = (job) => {
    console.log("in job handle")
    toggleJobExpansion(true)
  }

  return (
    <JobQualityContainer>
      <ContentContainer>
        <HeaderContainer>
          <HomeButtonLink>
            <Icon
              name="arrow-circle-left"
              onClick={handleNavigateToHome}
              style={{ cursor: "pointer" }}
            />{" "}
            <HomeButtomText onClick={handleNavigateToHome}>Home</HomeButtomText>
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
            placeholder="Search by jobgroup, job title, campaigns"
            value={searchQuery}
            className="Job-quality__SearchBox"
            onChange={setSearchQuery}
          />
          <GroupFilter
            onClick={() => toggleGroupDropdown(!isGroupDropdownOpen)}
          >
            <img src={Group} />
            {`Group by: ${groupFilter}`}
            {
              isGroupDropdownOpen && (
                <GroupDropdown
                  options={GROUP_OPTIONS}
                  selected={groupFilter}
                  className="JobQuality__Group-dropdown"
                  onSelect={(opt) => setGroupFilter(opt.label)}
                  onClose={() => toggleGroupDropdown(false)}
                />
              )
            }
          </GroupFilter>
        </FiltersContainer>
        <JobDetails
          jobs={Array.from({ length: 20 })}
          onJobExpand={handleJobExpand}
        />
      </ContentContainer>
      <ScoreContainer>
        <JobQualityWidget />
        <ParameterVsScore scores={PARAM_VS_SCORE} />
      </ScoreContainer>
      {
        isJobExpanded && (
          <Modal onClose={() => toggleJobExpansion(false)}>
            <Dialog onClose={() => toggleJobExpansion(false)}>
              <JobOptimisation />
            </Dialog>
          </Modal>
        )
      }
    </JobQualityContainer>
  );
};

export default JobQuality;
