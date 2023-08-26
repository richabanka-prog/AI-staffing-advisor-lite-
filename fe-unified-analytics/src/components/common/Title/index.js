import React from "react";

import { Text } from "./styles";

const Title = ({ text, title = "" }) => <Text title={title}>{text}</Text>;

export default Title;
