import styled from "styled-components";
import Upgrade from "../../../Upgrade";

const UnlockProContainer = styled.div`
  padding-bottom: 40px;
`;

const UnlockPro = ({ entity, unlockDetails, bannerSrc, widgetImages, ...props }) => {
  return (
    <UnlockProContainer>
      <Upgrade
        entity={entity}
        {...unlockDetails}
        bannerSrc={bannerSrc}
        bannerStatic
        widgetImages={widgetImages}
        {...props}
      />
    </UnlockProContainer>
  );
};

export default UnlockPro;
