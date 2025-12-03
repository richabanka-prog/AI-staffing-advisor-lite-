import { WidgetSkeletonContainer } from "./styles";

const WidgetSkeleton = ({
  style,
  children
}) => {
  return (
    <WidgetSkeletonContainer style={style}>
      {children}
    </WidgetSkeletonContainer>
  );
}

export default WidgetSkeleton;
