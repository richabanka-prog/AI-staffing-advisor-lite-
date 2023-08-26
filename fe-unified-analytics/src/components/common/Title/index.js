import React from "react";

import { Text } from "./styles";

const Title = ({ text, title = "", style }) => (
  <Text title={title} style={style}>
    {text}
  </Text>
);

export default Title;
