declare module "@/src/component/DotGrid" {
  import { CSSProperties, ComponentType } from "react";

  type DotGridProps = {
    dotSize?: number;
    gap?: number;
    baseColor?: string;
    activeColor?: string;
    proximity?: number;
    speedTrigger?: number;
    shockRadius?: number;
    shockStrength?: number;
    maxSpeed?: number;
    resistance?: number;
    returnDuration?: number;
    className?: string;
    style?: CSSProperties;
  };

  const DotGrid: ComponentType<DotGridProps>;
  export default DotGrid;
}
