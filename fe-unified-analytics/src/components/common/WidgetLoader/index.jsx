import { WigdetLoaderContainer, Bar } from "./styles";

const WidgetLoader = () => {
  return (
    <WigdetLoaderContainer>
      {
        Array.from({ length: 3 }).map((_, index) => (
          <Bar key={index} />
        ))
      }
    </WigdetLoaderContainer>
  );
}

export default WidgetLoader;