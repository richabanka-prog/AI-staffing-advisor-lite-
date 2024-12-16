import { useNavigate } from "react-router-dom";
import Icon from "../../common/Icon";
import { RoadmapNavBarContainer, RoadmapIframeBackButton, RoadmapNavBarHeader } from "./styles";
import { LOOKER_FILTER_KEYS, UNIFIED_VIEW_IDENTIFIERS } from "../../../constants/AppConstants";
import { useGlobalDataStore } from "../../../stores/global";
import { useShallow } from "zustand/react/shallow";

const RoadmapNavBar = ({ isRoadmapIframeNavbar, handleRoadmapIframeBackClick, searchParams }) => {
  const navigate = useNavigate();

  const { products , dashboards} = useGlobalDataStore(
    useShallow((state) => ({
      products: state.products,
      dashboards: state.dashboards,
    }))
  );
  
  const {defaultRoute, updatedSearchParams} = (() => {
    let defaultRoute;
    if (!products?.length) return {defaultRoute: "", updatedSearchParams: ""};
    const unified = products.find(
      (item) => item?.productKey === UNIFIED_VIEW_IDENTIFIERS.productKey
    );
    if(!!unified){
      defaultRoute = unified.route;
      searchParams.set(LOOKER_FILTER_KEYS.DASHBOARD_ID, dashboards?.[unified.dashboardMapIdentifierKey]?.id);
    }
    else{
      defaultRoute = products[0].route;
      searchParams.set(LOOKER_FILTER_KEYS.DASHBOARD_ID, dashboards?.[products[0].dashboardMapIdentifierKey]?.id);
    }
    return {defaultRoute, updatedSearchParams: searchParams};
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
           onClick={() => navigate(`${defaultRoute}?${updatedSearchParams.toString()}`)}
         />
         <RoadmapNavBarHeader>Return to dashboard</RoadmapNavBarHeader>
       </RoadmapIframeBackButton>
     )}
   </RoadmapNavBarContainer>
  );
};

export default RoadmapNavBar;