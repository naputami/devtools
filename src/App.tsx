import { useState } from "react";

import { ToolWorkspace } from "./components/ToolWorkspace";
import { Base64EncoderDecoder } from "./features/base64-encoder-decoder/components/Base64EncoderDecoder";
import { HtmlPdfExport } from "./features/htmlPdfExport/components/HtmlPdfExport";
import { JsonFormatterValidator } from "./features/json-formatter-validator/components/JsonFormatterValidator";
import { JwtDecoder } from "./features/jwt-decoder/components/JwtDecoder";
import { UrlEncoderDecoder } from "./features/url-encoder-decoder/components/UrlEncoderDecoder";

type ToolId = "json-formatter" | "jwt-decoder" | "base64" | "url" | "html-pdf";

const toolItems = [
  { id: "json-formatter", label: "JSON formatter" },
  { id: "jwt-decoder", label: "JWT decoder" },
  { id: "base64", label: "Base64 encode/decode" },
  { id: "url", label: "URL encode/decode" },
  { id: "html-pdf", label: "HTML to PDF" },
] as const;

function App() {
  const [activeTool, setActiveTool] = useState<ToolId>("json-formatter");

  return (
    <ToolWorkspace
      activeToolId={activeTool}
      onSelectTool={(toolId) => {
        if (
          toolId === "json-formatter" ||
          toolId === "jwt-decoder" ||
          toolId === "base64" ||
          toolId === "url" ||
          toolId === "html-pdf"
        ) {
          setActiveTool(toolId);
        }
      }}
      tools={toolItems}
    >
      {activeTool === "jwt-decoder" ? (
        <JwtDecoder />
      ) : activeTool === "base64" ? (
        <Base64EncoderDecoder />
      ) : activeTool === "url" ? (
        <UrlEncoderDecoder />
      ) : activeTool === "html-pdf" ? (
        <HtmlPdfExport />
      ) : (
        <JsonFormatterValidator />
      )}
    </ToolWorkspace>
  );
}

export default App;
