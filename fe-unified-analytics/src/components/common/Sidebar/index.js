import React from "react";

import {
  SidebarContainer,
} from "./styles";
import Option from "./Option";
import Section from "./Section";

const SECTIONS = [
  {
    title: "Products",
    options: [
      {
        title: "Career sites"
      },
      {
        title: "Programmatic"
      },
      {
        title: "CRM"
      }
    ]
  },
  {
    title: "Others",
    options: [
      {
        title: "Custom dashboard"
      },
      {
        title: "Team performance"
      },
      {
        title: "Market insights"
      }
    ]
  }
]

const Sidebar = ({

}) => {

  return (
    <SidebarContainer>
      <Option
        icon="demand"
        hoverIcon="demand"
        text="Overview"
        onClick={() => { }}
      />
      <Option
        icon="demand"
        hoverIcon="demand"
        text="Live jobs"
        onClick={() => { }}
      />
      {
        SECTIONS.map(section => (
          <Section
            key={section.title}
            title={section.title}
            options={section.options}
          />
        ))
      }
    </SidebarContainer>
  );
};

export default Sidebar;
