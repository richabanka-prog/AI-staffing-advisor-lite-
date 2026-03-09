import ProgressBar from "../../../../../components/common/ProgressBar";
import { getIconUrl } from "../../../../../constants/ApiRoutes";
import { StatCard, StatTitle, StatValue, StatDiff, DescriptionIcon } from "./styles";



const StatCardWidget = ({ data }) => {
  return (
    <StatCard key={data.title}>
      <StatTitle>{data.title}</StatTitle>
      <StatValue style={{ color: data.color }}>{data.value}</StatValue>
      <StatDiff>
        {data.showDiffIcon && (
          <DescriptionIcon
            src={getIconUrl(data.diffValue > 0 ? "greenUp" : "redDown")}
            alt={data.title}
          />
        )}
        {data.diff}
      </StatDiff>
      {
        data.progress && (
          <div style={{ width: "100%", marginTop: "1rem" }}>
            <ProgressBar value={data.progress} color={data.progressColor} />
          </div>
        )
      }
    </StatCard>
  );
}

export default StatCardWidget;