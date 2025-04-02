import React, { useEffect, useRef, useState } from "react";

import {
  CardWithDownArrowContainer,
  Score,
  Label,
  CardContent,
  TooltipArrow,
} from "./styles";
import { calculateArrowLeft } from "./helpers";

const CardWithDownArrow = ({ data, textColor, ...props }) => {
  const [cardWidth, setCardWidth] = useState(0);
  const myElementRef = useRef(null);

  useEffect(() => {
    if (myElementRef.current) {
      const elementWidth = myElementRef.current.clientWidth;
      setCardWidth(elementWidth);
    }
  }, []);

  const left = calculateArrowLeft(data?.value, data?.label)

  return (
    <CardWithDownArrowContainer
      {...props}
      left={data.left}
      cardWidth={cardWidth}
      ref={myElementRef}
      width={data.width}
      value={data.value}
    >
      <CardContent>
        <Score color={!!textColor ? textColor : data.color}>
          {!!data && data.labelValue}
        </Score>
        <Label>{!!data && data.label}</Label>
      </CardContent>
      <TooltipArrow value={parseInt(data.value)} left={left} />
    </CardWithDownArrowContainer>
  );
};

export default CardWithDownArrow;
