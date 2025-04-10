import React from "react";
import { Box } from "./styles";

const ArrowBox = ({ renderBoxText, direction = "bottom" }) => {
  return <Box className={`box arrow-${direction}`}>{renderBoxText()}</Box>;
};

export default ArrowBox;
