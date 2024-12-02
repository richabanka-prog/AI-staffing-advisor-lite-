import React, { useMemo, useState, useEffect } from "react";
import {
  ContentContainer,
  EmptyStateContainer,
  EmptyStateHeader,
  EmptyStateText,
  EmptyStateTextContainer,
  IframeContainer,
  RoadmapContainer,
} from "./styles";
import RoadmapCard from "../../components/Roadmap/RoadmapCard";
import RoadmapSidebar from "../../components/Roadmap/RoadmapSidebar";
import { useFetchRoadmapFeatures } from "../../api/roadmap";
import Icon from "../../components/common/Icon";

const RoadmapSidebarOptions = [
  {
    label: "All",
    value: "",
    emptyStateText: "Check back soon for new updates.",
    icon: "four-square",
    iconSelected: "four-square-filled",
  },
  {
    label: "Upcoming",
    value: "UPCOMING",
    emptyStateText:
      "No upcoming releases are currently planned. Check back later for updates!",
    icon: "calendar-round",
    iconSelected: "calendar-round-filled",
  },
  {
    label: "Released",
    value: "RELEASED",
    emptyStateText:
      "It looks like there are no releases to show right now. Stay tuned—we’re just getting started!",
    icon: "rocket",
    iconSelected: "rocket-filled",
  },
];

const Roadmap = ({ roadmapIframe, setRoadmapIframe }) => {
  const { data: roadmapFeatures, refetch } = useFetchRoadmapFeatures();
  const [selectedOption, setSelectedOption] = useState(
    RoadmapSidebarOptions[0].value
  );
  const [shouldRefetch, setShouldRefetch] = useState(false);

  useEffect(() => {
    if (shouldRefetch) {
      refetch();
      setShouldRefetch(false);
    }
  }, [shouldRefetch, refetch]);

  const features = useMemo(() => {
    const allFeatures = roadmapFeatures?.data?.content || [];
    if (selectedOption) {
      return allFeatures.filter((feature) => feature.status === selectedOption);
    }
    return allFeatures;
  }, [roadmapFeatures, selectedOption]);

  const handleOptionChange = (option) => {
    setSelectedOption(option);
  };

  const handleVoteAction = () => {
    setShouldRefetch(true);
  };

  return (
    <RoadmapContainer setPadding={!roadmapIframe}>
      {!roadmapIframe && (
        <>
          <RoadmapSidebar
            selectedOption={selectedOption}
            handleOptionChange={handleOptionChange}
            RoadmapSidebarOptions={RoadmapSidebarOptions}
          />
          <ContentContainer>
            {features?.length > 0 ? (
              features?.map((roadmapItem) => {
                return (
                  <RoadmapCard
                    data={roadmapItem}
                    key={roadmapItem?.id}
                    onVoteAction={handleVoteAction}
                    setRoadmapIframe={setRoadmapIframe}
                  />
                );
              })
            ) : (
              <EmptyStateContainer>
                <Icon name="no-updates-roadmap" alt="no-updates-roadmap" />
                <EmptyStateTextContainer>
                  <EmptyStateHeader>No updates yet!</EmptyStateHeader>
                  <EmptyStateText>
                    {
                      RoadmapSidebarOptions.find(
                        (option) => option.value === selectedOption
                      )?.emptyStateText
                    }
                  </EmptyStateText>
                </EmptyStateTextContainer>
              </EmptyStateContainer>
            )}
          </ContentContainer>
        </>
      )}
      {roadmapIframe && (
        <IframeContainer>
          <iframe src={roadmapIframe} title="Roadmap"/>
        </IframeContainer>
      )}
    </RoadmapContainer>
  );
};

export default Roadmap;
