import Icon from "../../common/Icon";
import { RoadmapNavBarContainer, RoadmapIframeBackButton, RoadmapIframeBackButtonText, RoadmapNavBarHeader } from "./styles";

const RoadmapNavBar = ({ isRoadmapIframeNavbar, handleRoadmapIframeBackClick, navigate }) => (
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
         <RoadmapIframeBackButtonText>Back</RoadmapIframeBackButtonText>
       </RoadmapIframeBackButton>
     ) : (
       <>
         <Icon
           name="arrow-full-right-white"
           alt="arrow-full-right-white"
           height="24"
           width="24"
           style={{ color: "#fff !important", cursor: "pointer" }}
           onClick={() => navigate('/')}
         />
         <RoadmapNavBarHeader>What's new</RoadmapNavBarHeader>
       </>
     )}
   </RoadmapNavBarContainer>
);

export default RoadmapNavBar;