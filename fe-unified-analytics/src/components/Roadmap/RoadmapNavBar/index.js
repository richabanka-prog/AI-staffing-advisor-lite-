import { useLocation, useNavigate } from "react-router-dom";
import Icon from "../../common/Icon";
import { RoadmapNavBarContainer, RoadmapIframeBackButton, RoadmapNavBarHeader } from "./styles";

const RoadmapNavBar = ({ isRoadmapIframeNavbar, handleRoadmapIframeBackClick, searchParams }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const prevLocation = location.state?.prevLocation;
  const prevSearchParams = location.state?.prevSearchParams;

  return (
    <RoadmapNavBarContainer>
      {isRoadmapIframeNavbar ? (
        <RoadmapIframeBackButton onClick={handleRoadmapIframeBackClick}>
         <Icon
           name="arrow-circle-left"
           alt="arrow-circle-left"
           height="20"
           width="20"
           style={{ cursor: "pointer", filter: "invert(1) brightness(10)" }}
         />
         <RoadmapNavBarHeader>Back</RoadmapNavBarHeader>
       </RoadmapIframeBackButton>
     ) : (
       <RoadmapIframeBackButton>
         <Icon
           name="arrow-circle-left"
           alt="arrow-circle-left"
           height="20"
           width="20"
           style={{ filter: "invert(1) brightness(10)", cursor: "pointer" }}
           onClick={() => navigate(`${prevLocation}?${prevSearchParams}`)}
         />
         <RoadmapNavBarHeader>Return to dashboard</RoadmapNavBarHeader>
       </RoadmapIframeBackButton>
     )}
   </RoadmapNavBarContainer>
  );
};

export default RoadmapNavBar;