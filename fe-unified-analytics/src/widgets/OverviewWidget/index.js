import React, { useMemo } from "react";
import { Anchor } from "../../styles/Typography"

import {
    SummaryWidgetWrapper, SummaryWidgetHeader, Title, Widget,
    Label, ValueH6, Span, ValueH7Med,
} from './styles';
import { Icon } from '../../components/common';

import { parseOverviewData } from "./helper";

const MainSummaryWidget = ({ data }) => {
    const overviewData = useMemo(() => {
        const stats = data[0];
        const parsedData = parseOverviewData(stats);
        return parsedData;
    }, [data]);

    return (
        <SummaryWidgetWrapper>
            <SummaryWidgetHeader>
                <Title>Overview</Title>
                {/* <Anchor>View more</Anchor> */}
            </SummaryWidgetHeader>
            {
                overviewData.map((item) => (
                    <Widget key={item.title}>
                        <Icon name={item.title.toLowerCase()} />
                        <Span>
                            <Label>{item.title}</Label>
                            {/* <ValueH6>{e.stats}</ValueH6> */}
                        </Span>
                        <ValueH7Med>{`${item?.unit || ''}${item.value}`}</ValueH7Med>
                    </Widget>
                ))
            }
        </SummaryWidgetWrapper>
    );
};

export default MainSummaryWidget;
