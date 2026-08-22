import { useCallback, useState } from "react";
import CustomCursor from "./components/CustomCursor";
import LoadingScreen from "./components/LoadingScreen";
import ErrorPage from "./sections/ErrorPage";
import FansPage from "./sections/FansPage";
import HackerGate from "./sections/HackerGate";
import HomePage from "./sections/HomePage";
import PlaceholderPage from "./sections/PlaceholderPage";

export type Route =
  | "home"
  | "hacker"
  | "error"
  | "fans"
  | "about"
  | "works"
  | "emotions"
  | "contact";

export type GateTarget =
  | "about"
  | "fans"
  | "works"
  | "emotions"
  | "contact"
  | "zodiac";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [route, setRoute] = useState<Route>("home");
  const [targetSection, setTargetSection] = useState<GateTarget | "">("");
  const [unlocked, setUnlocked] = useState(false);

  const handleSectionClick = useCallback((section: Exclude<GateTarget, "zodiac">) => {
    if (unlocked) {
      setRoute(section);
      return;
    }
    setTargetSection(section);
    setRoute("hacker");
  }, [unlocked]);

  const handleZodiacClick = useCallback(() => {
    setTargetSection("zodiac");
    setRoute("hacker");
  }, []);

  const handleGateSuccess = useCallback((section: GateTarget) => {
    if (section === "zodiac") {
      setUnlocked(true);
      setRoute("home");
      return;
    }
    setRoute(section);
  }, []);

  const handleGateFail = useCallback(() => {
    setRoute("error");
  }, []);

  const handleBack = useCallback(() => {
    setRoute("home");
  }, []);

  return (
    <div className="relative" style={{ overflow: "hidden", width: "100%", height: "100%" }}>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <CustomCursor />
      {route === "home" && (
        <HomePage
          loaded={loaded}
          onSectionClick={handleSectionClick}
          onZodiacClick={handleZodiacClick}
          unlocked={unlocked}
        />
      )}
      {route === "hacker" && (
        <HackerGate
          targetSection={targetSection}
          onSuccess={handleGateSuccess}
          onFail={handleGateFail}
          onBack={handleBack}
        />
      )}
      {route === "error" && <ErrorPage onBack={handleBack} />}
      {route === "fans" && <FansPage onBack={handleBack} />}
      {(route === "about" || route === "works" || route === "emotions" || route === "contact") && (
        <PlaceholderPage section={route} onBack={handleBack} />
      )}
    </div>
  );
}
