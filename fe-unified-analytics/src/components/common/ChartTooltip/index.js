import React from 'react';
import { TooltipContainer, Title, TextContainer, Text } from "./styles";

const ChartTooltip = ({ title, label, value }) => {
    return (
        <TooltipContainer>
            <Title>{title}</Title>
            <TextContainer>
                <Text>{label || ''}</Text>
                <Text>{value || ''}</Text>
            </TextContainer>
        </TooltipContainer>
    );
}

export default ChartTooltip;
