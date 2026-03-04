import {
  StatContainer,
  StatsContainer,
  Title,
  ValueText,
  Progress,
} from "./styles";

import Icon from "../../../../components/common/Icon";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";

const Stat = ({
  icon,
  title,
  count,
  label,
  diffIcon,
  description,
  bgColor,
}) => {
  return (
    <StatContainer>
      <Icon name={icon} alt={icon} height="24" width="24" />
      <StatsContainer>
        <Title>{title}</Title>
        <ValueText>
          <strong>{formatNumberThousandSeparatedWithoutCurrency(count)}</strong>
          &nbsp;{label}
        </ValueText>
        <Progress bgColor={bgColor} />
        <ValueText>
          {
            diffIcon && (
              <Icon
                name={diffIcon}
                alt={diffIcon}
                style={{ height: "fit-content" }}
              />
            )
          }
          {description && <span>{description}</span>}
        </ValueText>
      </StatsContainer>
    </StatContainer>
  );
};

export default Stat;
