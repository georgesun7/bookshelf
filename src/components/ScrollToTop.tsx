import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Jumps to the top of the page whenever you go to a different page on the site.
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
