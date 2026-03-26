import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import Tab from "../Tab";

const RouterTab = ({
  options,
  displayKey = "title",
  linkKey = "redirect",
  badgeKey = "badge",
  selected,
  onTabChange,
  tabOptionStyle,
}) => {
  let [searchParams] = useSearchParams();
  let navigate = useNavigate();

  const handleTabChange = (opt) => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: opt[linkKey],
      search: urlSearchParams,
    });
    onTabChange(opt[displayKey]);
  };

  return (
    <Tab
      options={options}
      displayKey={displayKey}
      badgeKey={badgeKey}
      selected={selected}
      onTabChange={handleTabChange}
      tabOptionStyle={tabOptionStyle}
    />
  );
};

export default RouterTab;
