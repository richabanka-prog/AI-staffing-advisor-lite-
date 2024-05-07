import React, { useEffect, useRef, useState } from "react";

import {
  CardWithDownArrowContainer,
  Score,
  Label,
  CardContent,
  TooltipArrow,
} from "./styles";

const CardWithDownArrow = ({ data, textColor, ...props }) => {
  const [cardWidth, setCardWidth] = useState(0);
  const myElementRef = useRef(null);

  useEffect(() => {
    if (myElementRef.current) {
      const elementWidth = myElementRef.current.clientWidth;
      setCardWidth(elementWidth);
    }
  }, []);

  return (
    <CardWithDownArrowContainer
      {...props}
      left={data.left}
      cardWidth={cardWidth}
      ref={myElementRef}
      width={data.width}
      className="card-with-down-arrow-container"
    >
      <CardContent>
        <Score color={!!textColor ? textColor : data.color}>
          {!!data && data.value}
        </Score>
        <Label>{!!data && data.label}</Label>
      </CardContent>
      <TooltipArrow />
    </CardWithDownArrowContainer>
  );
};

export default CardWithDownArrow;
