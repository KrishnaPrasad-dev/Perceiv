declare module "@/src/component/Hyperspeed" {
  import { ComponentType } from "react";

  type HyperspeedProps = {
    effectOptions?: Record<string, unknown>;
  };

  const Hyperspeed: ComponentType<HyperspeedProps>;
  export default Hyperspeed;
}
