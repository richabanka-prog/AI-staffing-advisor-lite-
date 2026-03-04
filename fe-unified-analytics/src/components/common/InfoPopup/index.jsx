import {
  InfoPopupContainer,
  PopupContainer,
  TextContainer,
  Arrow,
} from './styles';

import Icon from '../Icon';

const InfoPopup = ({
  text,
  icon = "info",
  className,
  ...props
}) => {
  return (
    <InfoPopupContainer>
      <Icon
        name={icon}
        height="16"
        width="16"
        style={{ cursor: "pointer", paddingTop: "0.1rem" }}
        {...props}
      />
      <PopupContainer>
        <TextContainer className={className}>
          <p>{text || ""}</p>
        </TextContainer>
        <Arrow />
      </PopupContainer>
    </InfoPopupContainer>
  );
}

export default InfoPopup;