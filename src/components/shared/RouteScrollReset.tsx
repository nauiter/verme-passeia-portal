import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const RouteScrollReset = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

export default RouteScrollReset;
