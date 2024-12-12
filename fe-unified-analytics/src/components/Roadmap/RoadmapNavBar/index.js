import { useNavigate } from "react-router-dom";
import Icon from "../../common/Icon";
import { RoadmapNavBarContainer, RoadmapIframeBackButton, RoadmapNavBarHeader } from "./styles";
import { UNIFIED_VIEW_IDENTIFIERS } from "../../../constants/AppConstants";
import { useGlobalDataStore } from "../../../stores/global";
import { useShallow } from "zustand/react/shallow";

const RoadmapNavBar = ({ isRoadmapIframeNavbar, handleRoadmapIframeBackClick, searchParams }) => {
  const navigate = useNavigate();

  const { products } = useGlobalDataStore(
    useShallow((state) => ({
      products: state.products,
    }))
  );

  const defaultRoute = (() => {
    if (!products?.length) return "";
    const unified = products.find(
      (item) => item?.productKey === UNIFIED_VIEW_IDENTIFIERS.productKey
    );
    if (!!unified) return unified.route;
    return products[0].route;
  })();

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
           onClick={() => navigate(`${defaultRoute}?${searchParams.toString()}`, {replace: true})}
         />
         <RoadmapNavBarHeader>Return to dashboard</RoadmapNavBarHeader>
       </RoadmapIframeBackButton>
     )}
   </RoadmapNavBarContainer>
  );
};

export default RoadmapNavBar;