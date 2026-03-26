import React from "react";

import { CLOUDFRONT_URL } from "../../../constants/Environment";

const Icon = ({ name, type = "svg", ...props }) => {
  if (!name) return null;

  const { height = "16", width = "16", ...rest } = props;

  return (
    <img
      src={`${CLOUDFRONT_URL}/icons/${name}.${type}`}
      height={height}
      width={width}
      alt={name}
      {...rest}
    />
  );
};

export default Icon;
