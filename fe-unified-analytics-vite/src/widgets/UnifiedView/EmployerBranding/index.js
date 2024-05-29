import React, { useMemo, useState } from "react";

import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import Title from "../../../components/common/Title";

import {
  EmployerBrandingContainer,
  Footer,
  FooterText,
  EmployerBrandingContentContainer,
  BrandingWidgetContainer,
  EmployerBrandingStats,
  BrandingEntity,
  BrandingEntityName,
  BrandingEntityValue,
  BrandingEntityContainer,
  Separator,
  EffectiveMetricStatsContainer,
  EffectiveMetricStat,
  MetricColorBar,
  EffectiveMetricStatContainer,
  EffectiveMetricEntity,
  EffectiveMetricEntityName,
  EffectiveMetricEntityCount,
  ApplicationsDonut,
  HiresDonut,
} from "./styles";
import { constructChart } from "./helpers";

const TITLE_STYLE = {
  margin: 0,
  color: "#252f3f",
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "30px",
  marginBottom: "2rem",
};

const BRANDING_DATA = [
  {
    name: "Branding campaigns",
    value: 7400,
  },
  {
    name: "Branding spend",
    value: "$7200",
  },
];

const METRIC_STATS = [
  {
    barColor: "#525DC2",
    entityStats: [
      {
        name: "Effective applies",
        count: 3.422,
      },
      {
        name: "Effective CPA",
        count: "$4.8",
      },
    ],
  },
  {
    barColor: "#649EF5",
    entityStats: [
      {
        name: "Effective hires",
        count: 22,
      },
      {
        name: "Effective CPH",
        count: "$322",
      },
    ],
  },
];

const EmployerBranding = ({ data, config, uiConfig }) => {
  const [selection, setSelection] = useState(null);

  const applicationDonutOptions = useMemo(() => {
      const options = constructChart(data.applicationsData);
      return options;
  }, [data]);

  const hiresDonutOptions = useMemo(() => {
      const options = constructChart(data.hiresData);
      return options;
  }, [data]);

  return (
    <EmployerBrandingContainer>
      {!!config?.showTitle && (
        <Title text={config?.title || ""} styles={TITLE_STYLE} />
      )}
      <EmployerBrandingContentContainer>
        <BrandingWidgetContainer>
          {!!applicationDonutOptions && (
            <ApplicationsDonut>
              <HighchartsReact
                highcharts={Highcharts}
                options={applicationDonutOptions}
                immutable
              />
            </ApplicationsDonut>
          )}
          {!!hiresDonutOptions && (
            <HiresDonut>
              <HighchartsReact
                highcharts={Highcharts}
                options={hiresDonutOptions}
                immutable
              />
            </HiresDonut>
          )}
        </BrandingWidgetContainer>
        <EmployerBrandingStats>
          <BrandingEntityContainer>
            {BRANDING_DATA.map((dataObj) => (
              <BrandingEntity>
                <BrandingEntityName>{dataObj.name}</BrandingEntityName>
                <BrandingEntityValue>{dataObj.value}</BrandingEntityValue>
              </BrandingEntity>
            ))}
          </BrandingEntityContainer>
          <Separator />
          <EffectiveMetricStatsContainer>
            {METRIC_STATS.map((dataObj) => (
              <EffectiveMetricStatContainer>
                <MetricColorBar barColor={dataObj.barColor} />
                <EffectiveMetricStat>
                  {dataObj.entityStats.map((entityObj) => (
                    <EffectiveMetricEntity>
                      <EffectiveMetricEntityName>
                        {entityObj.name}
                      </EffectiveMetricEntityName>
                      <EffectiveMetricEntityCount>
                        {entityObj.count}
                      </EffectiveMetricEntityCount>
                    </EffectiveMetricEntity>
                  ))}
                </EffectiveMetricStat>
              </EffectiveMetricStatContainer>
            ))}
          </EffectiveMetricStatsContainer>
        </EmployerBrandingStats>
      </EmployerBrandingContentContainer>
      <Footer>
        <FooterText>
          <span className="heading">Effective Applies / Hires : </span>This is
          our estimation of applies contributed indirectly and directly by
          employer branding campaign using our proprietary multi touch
          attribution model
        </FooterText>
      </Footer>
    </EmployerBrandingContainer>
  );
};

export default EmployerBranding;
