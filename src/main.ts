import "lenis/dist/lenis.css";
import raf from "./scroll";

import { heroAnimations } from "./components/hero/hero";

heroAnimations();
requestAnimationFrame(raf);
