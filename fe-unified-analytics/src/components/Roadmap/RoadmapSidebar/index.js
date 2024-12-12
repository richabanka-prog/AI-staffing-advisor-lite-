import { useEffect, useState } from "react";
import Icon from "../../common/Icon";
import { RoadmapSidebarContainer, RoadmapSidebarOption } from "./styles";

const RoadmapSidebar = ({selectedOption, handleOptionChange, RoadmapSidebarOptions}) => {

  return (
    <RoadmapSidebarContainer>
      {RoadmapSidebarOptions.map((option, index) => (
        <RoadmapSidebarOption
          key={index}
          style={{
            background:
              selectedOption === option.value ? "#e4e8ff" : "transparent",
            color: selectedOption === option.value ? "#303F9F" : "#3D4759",
          }}
          onClick={() => handleOptionChange(option?.value)}
        >
          <Icon
            name={
              selectedOption === option.value ? option?.iconSelected : option?.icon
            }
            alt={option.label}
            height={20}
            width={20}
          />
          {option.label}
        </RoadmapSidebarOption>
      ))}
    </RoadmapSidebarContainer>
  );
};

export default RoadmapSidebar;
