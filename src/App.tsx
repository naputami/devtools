import { useState } from "react";

import { ToolWorkspace } from "./components/ToolWorkspace";
import { JsonFormatterValidator } from "./features/json-formatter-validator/components/JsonFormatterValidator";
import { JwtDecoder } from "./features/jwt-decoder/components/JwtDecoder";

type ToolId = "json-formatter" | "jwt-decoder";

const toolItems = [
  { id: "json-formatter", label: "JSON formatter" },
  { id: "jwt-decoder", label: "JWT decoder" },
  { id: "base64", label: "Base64 encode/decode", disabled: true },
  { id: "url", label: "URL encode/decode", disabled: true },
] as const;

function App() {
  const [activeTool, setActiveTool] = useState<ToolId>("json-formatter");

  return (
    <ToolWorkspace
      activeToolId={activeTool}
      onSelectTool={(toolId) => {
        if (toolId === "json-formatter" || toolId === "jwt-decoder") {
          setActiveTool(toolId);
        }
      }}
      tools={toolItems}
    >
      {activeTool === "jwt-decoder" ? <JwtDecoder /> : <JsonFormatterValidator />}
    </ToolWorkspace>
  );
}

export default App;
