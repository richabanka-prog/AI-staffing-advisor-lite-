import React, { useEffect, useState } from "react";
import {
  ContentContainer,
  EmptyStateContainer,
  EmptyStateHeader,
  EmptyStateText,
  EmptyStateTextContainer,
  RoadmapContainer,
} from "./styles";
import RoadmapCard from "../../components/Roadmap/RoadmapCard";
import RoadmapSidebar from "../../components/Roadmap/RoadmapSidebar";
import { useFetchRoadmapFeatures } from "../../api/roadmap";
import Icon from "../../components/common/Icon";

// const data = [
//   {
//     id: 1,
//     title: "Introducing the Sales Scenario planner",
//     description:
//       "The Scenario Planner is a powerful tool designed to optimize recruitment strategies by effectively planning recruitment spend, estimating time to hire, and selecting the best job boards for sponsoring job posts. This feature ensures cost-efficient and targeted recruitment efforts, helping organizations attract the right talent quickly.",
//     detailUrls: {
//       s3image: "",
//       FigmaProto:
//         "https://www.figma.com/proto/Sxa4pALSa1QXavWGWymkc9/Unified-analytics?embed_host=share&hide-ui=1&hotspot-hints=0&kind=proto&node-id=208-183738&page-id=208%3A55362&scaling=min-zoom&starting-point-node-id=77%3A1061&t=XEXa6txbVYIXkRnY-1&type=design&viewport=2389%2C1789%2C0.16",
//     },
//     requiresAuthForDetailUrls: false,
//     imageUrls: [],
//     status: "UPCOMING",
//     likes: 0,
//     dislikes: 0,
//     likedByAccountIds: ["rahulyadav@joveo.com"],
//     dislikedByAccountIds: ["string"],
//     releaseDate: "2024-11-05T05:19:04.997",
//     createdAt: "2024-11-05T11:19:42.48106",
//     createdByAccountId: "string",
//     updatedAt: "2024-11-05T11:19:42.766906",
//     updatedByAccountId: "ripple@joveo.com",
//   },
//   {
//     id: 2,
//     title: "Introducing the Sales Scenario planner",
//     description:
//       "The Scenario Planner is a powerful tool designed to optimize recruitment strategies by effectively planning recruitment spend, estimating time to hire, and selecting the best job boards for sponsoring job posts. This feature ensures cost-efficient and targeted recruitment efforts, helping organizations attract the right talent quickly.",
//     detailUrls: {
//       s3image: "",
//       FigmaProto:
//         "https://www.figma.com/proto/Sxa4pALSa1QXavWGWymkc9/Unified-analytics?embed_host=share&hide-ui=1&hotspot-hints=0&kind=proto&node-id=208-183738&page-id=208%3A55362&scaling=min-zoom&starting-point-node-id=77%3A1061&t=XEXa6txbVYIXkRnY-1&type=design&viewport=2389%2C1789%2C0.16",
//     },
//     requiresAuthForDetailUrls: false,
//     imageUrls: [],
//     status: "RELEASE",
//     likes: 0,
//     dislikes: 0,
//     likedByAccountIds: ["string"],
//     dislikedByAccountIds: ["string"],
//     releaseDate: "2024-11-05T05:19:04.997",
//     createdAt: "2024-11-05T11:19:42.48106",
//     createdByAccountId: "string",
//     updatedAt: "2024-11-05T11:19:42.766906",
//     updatedByAccountId: "ripple@joveo.com",
//   },
//   {
//     id: 3,
//     title: "Introducing the Sales Scenario planner",
//     description:
//       "The Scenario Planner is a powerful tool designed to optimize recruitment strategies by effectively planning recruitment spend, estimating time to hire, and selecting the best job boards for sponsoring job posts. This feature ensures cost-efficient and targeted recruitment efforts, helping organizations attract the right talent quickly.",
//     detailUrls: {
//       s3image: "",
//       FigmaProto:
//         "https://www.figma.com/proto/Sxa4pALSa1QXavWGWymkc9/Unified-analytics?embed_host=share&hide-ui=1&hotspot-hints=0&kind=proto&node-id=208-183738&page-id=208%3A55362&scaling=min-zoom&starting-point-node-id=77%3A1061&t=XEXa6txbVYIXkRnY-1&type=design&viewport=2389%2C1789%2C0.16",
//     },
//     requiresAuthForDetailUrls: false,
//     imageUrls: [],
//     status: "UPCOMING",
//     likes: 0,
//     dislikes: 0,
//     likedByAccountIds: ["string"],
//     dislikedByAccountIds: ["string"],
//     releaseDate: "2024-11-05T05:19:04.997",
//     createdAt: "2024-11-05T11:19:42.48106",
//     createdByAccountId: "string",
//     updatedAt: "2024-11-05T11:19:42.766906",
//     updatedByAccountId: "ripple@joveo.com",
//   },
// ];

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

const Roadmap = () => {
  const { data: roadmapFeatures } = useFetchRoadmapFeatures();
  const [selectedOption, setSelectedOption] = useState(null);
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    setFeatures(roadmapFeatures?.data?.content || []);
    setSelectedOption(RoadmapSidebarOptions[0].value);
  }, [roadmapFeatures]);

  const handleOptionChange = (option) => {
    setSelectedOption(option);
    const features = roadmapFeatures?.data?.content || [];
    if (option) {
      const filteredFeatures = features.filter(
        (feature) => feature.status === option
      );
      setFeatures(filteredFeatures);
    } else {
      setFeatures(features);
    }
  };

  return (
    <RoadmapContainer>
      <RoadmapSidebar
        selectedOption={selectedOption}
        handleOptionChange={handleOptionChange}
        RoadmapSidebarOptions={RoadmapSidebarOptions}
      />
      <ContentContainer>
        {features?.length > 0 ? (
          features?.map((roadmapItem) => {
            return <RoadmapCard data={roadmapItem} key={roadmapItem?.id} />;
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
    </RoadmapContainer>
  );
};

export default Roadmap;
