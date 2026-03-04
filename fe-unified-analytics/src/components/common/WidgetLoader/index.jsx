import {
  WigdetLoaderContainer,
  Bar,
  SpinnerContainer
} from "./styles";

const WidgetLoader = ({ style }) => {
  return (
    <WigdetLoaderContainer style={style}>
      <SpinnerContainer>
        {
          Array.from({ length: 3 }).map((_, index) => (
            <Bar key={index} />
          ))
        }
      </SpinnerContainer>
    </WigdetLoaderContainer>
  );
}

export default WidgetLoader;