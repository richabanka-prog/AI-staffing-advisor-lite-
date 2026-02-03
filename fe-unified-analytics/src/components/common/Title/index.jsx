import React from "react";

import { Text } from "./styles";

const Title = ({ text, title = "", styles }) => (
  <Text title={title} style={styles}>
    {text}
  </Text>
);

export default Title;
