import React, { useState } from "react";
import {
  ContentContainer,
  ContentImageContainer,
  ContentInfoContainer,
  Description,
  LearnMoreButton,
  LearnMoreContainer,
  LikeDislikeContainer,
  RoadmapCardContainer,
  RoadmapCardHeader,
  Status,
  Title,
} from "./styles";
import Icon from "../../common/Icon";
import {
  dislikeRoadmapFeature,
  likeRoadmapFeature,
} from "../../../services/apis";
import { getItemFromLocalStorage } from "../../../helpers/commonHelper";
import { EMAIL_LS_KEY } from "../../../constants/AppConstants";

const RoadmapCard = ({ data }) => {
  const { title, description, status, id, detailUrls, imageUrls } = data;
  const imageUrl = imageUrls?.[0];

  const email = getItemFromLocalStorage(EMAIL_LS_KEY);
  const likedByAccountIds = data?.likedByAccountIds;
  const dislikedByAccountIds = data?.dislikedByAccountIds;

  const isLiked = likedByAccountIds?.includes(email);
  const isDisliked = dislikedByAccountIds?.includes(email);

  const [localLikedState, setLocalLikedState] = useState(isLiked);
  const [localDislikedState, setLocalDislikedState] = useState(isDisliked);

  const handleLike = async (id) => {
    try {
      await likeRoadmapFeature(id);
      setLocalLikedState(true);
      setLocalDislikedState(false);
    } catch (error) {
      console.log("error in like", error);
    }
  };
  const handleDislike = async (id) => {
    try {
      await dislikeRoadmapFeature(id);
      setLocalDislikedState(true);
      setLocalLikedState(false);
    } catch (error) {
      console.log("error in dislike", error);
    }
  };

  const handleLearnMore = (id) => {
    const navigateUrl = detailUrls?.["FigmaProto"];
    if(!!navigateUrl){
      window.open(navigateUrl, "_blank");
    }
  };

  return (
    <RoadmapCardContainer>
      <RoadmapCardHeader>
        <Status status={status}>{status}</Status>
        <LikeDislikeContainer>
          <Icon
            name={localLikedState ? "thumbUp-blue" : "thumbUp"}
            alt="like"
            style={{ cursor: "pointer"}}
            onClick={() => handleLike(id)}
            height={20}
            width={20}
          />
          <Icon
            name={localDislikedState ? "thumbDown-blue" : "thumbDown"}
            alt="dislike"
            style={{ cursor: "pointer" }}
            onClick={() => handleDislike(id)}
            height={20}
            width={20}
          />
        </LikeDislikeContainer>
      </RoadmapCardHeader>
      <ContentContainer>
        <ContentInfoContainer>
          <Title>{title}</Title>
          <Description 
            dangerouslySetInnerHTML={{ 
              __html: description 
            }} 
          />
        </ContentInfoContainer>
        <ContentImageContainer>
          {imageUrl && <img src={imageUrl} alt="roadmap" />}
        </ContentImageContainer>
      </ContentContainer>
      <LearnMoreContainer onClick={() => handleLearnMore(id)}>
        <LearnMoreButton>Learn More</LearnMoreButton>
        <Icon
          name="arrow-full-right"
          alt="arrow-full-right"
          className="arrow-full-right"
        />
      </LearnMoreContainer>
    </RoadmapCardContainer>
  );
};

export default RoadmapCard;
