import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Icon from "../../common/Icon";
import { RoadmapNavBarContainer, RoadmapIframeBackButton, RoadmapNavBarHeader } from "./styles";
import { useEffect, useState } from "react";

const RoadmapNavBar = ({ isRoadmapIframeNavbar, handleRoadmapIframeBackClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [prevLocation, setPrevLocation] = useState();
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if(location.state?.prevLocation) {
      setPrevLocation(location.state?.prevLocation);
    }
  }, [location.state?.prevLocation]);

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
           onClick={() => navigate(`${prevLocation}?${searchParams.toString()}`)}
         />
         <RoadmapNavBarHeader>Return to dashboard</RoadmapNavBarHeader>
       </RoadmapIframeBackButton>
     )}
   </RoadmapNavBarContainer>
  );
};

export default RoadmapNavBar;