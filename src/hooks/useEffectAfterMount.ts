import {
  useEffect,
  useRef,
  type DependencyList,
  type EffectCallback,
} from "react";

export const useEffectAfterMount = (
  effect: EffectCallback,
  dependencies: DependencyList
) => {
  const didMount = useRef(false);

  useEffect(() => {
    if (didMount.current) {
      return effect();
    } else {
      didMount.current = true;
    }
  }, [dependencies, effect]);
};
