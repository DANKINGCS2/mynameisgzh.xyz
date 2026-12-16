import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useState,
  type ReactNode,
} from "react";
const Model = lazy(() => import("./Model"));
class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
let available: boolean | undefined;
export function Artifact({
  fallback,
  ...props
}: {
  fallback: ReactNode;
  kind?: string;
  src?: string;
  playing?: boolean;
}) {
  const [ready, set] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      if (available === undefined) {
        const gl = document.createElement("canvas").getContext("webgl2");
        available = !!gl;
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      }
      set(!mq.matches && !!available);
    }
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return ready ? (
    <Boundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <Model {...props} />
      </Suspense>
    </Boundary>
  ) : (
    fallback
  );
}
