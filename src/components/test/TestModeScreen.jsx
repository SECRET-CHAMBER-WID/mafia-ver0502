import { useState } from "react";
import { TestMenu } from "./TestMenu.jsx";
import { TestPreview } from "./TestPreview.jsx";

/**
 * Top-level test mode container. Shows the menu first, then the chosen preview.
 */
export function TestModeScreen({ onBack }) {
  const [view, setView] = useState(null);

  if (view === null) {
    return <TestMenu onPick={setView} onBack={onBack} />;
  }
  return <TestPreview view={view} onBack={() => setView(null)} />;
}
