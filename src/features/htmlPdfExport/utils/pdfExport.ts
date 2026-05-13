import type { HtmlPdfExportOptions } from "../types/htmlPdfExport";
import { mapHtmlPdfExportOptions } from "./exportOptions";

export interface HtmlPdfPrintInput {
  options: HtmlPdfExportOptions;
  sanitizedHtml: string;
}

function buildPrintDocument({
  options,
  sanitizedHtml,
}: HtmlPdfPrintInput): string {
  const mappedOptions = mapHtmlPdfExportOptions(options);

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'none'; font-src 'none'; media-src 'none'; frame-src 'none'; object-src 'none';" />
    <title>HTML Preview Export</title>
    <style>
      @page {
        size: ${mappedOptions.cssPageSize} ${mappedOptions.orientation};
        margin: ${mappedOptions.cssMargin};
      }

      html,
      body {
        background: #ffffff;
        color: #111827;
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 12pt;
        line-height: 1.5;
        margin: 0;
      }

      * {
        box-sizing: border-box;
        max-width: 100%;
      }

      table {
        border-collapse: collapse;
        break-inside: auto;
        margin: 0 0 1rem;
        width: 100%;
      }

      thead {
        display: table-header-group;
      }

      tfoot {
        display: table-footer-group;
      }

      tr {
        break-inside: avoid;
      }

      th,
      td {
        border: 1px solid #cbd5e1;
        padding: 6px 8px;
        text-align: left;
        vertical-align: top;
      }

      th {
        background: #f8fafc;
        font-weight: 700;
      }

      pre,
      code {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }

      img,
      video,
      iframe,
      object,
      embed {
        display: none !important;
      }

      a {
        color: inherit;
        text-decoration: underline;
      }
    </style>
  </head>
  <body>${sanitizedHtml}</body>
</html>`;
}

export function printSanitizedPreviewPdf(input: HtmlPdfPrintInput): Promise<void> {
  return new Promise((resolve, reject) => {
    const printFrame = document.createElement("iframe");
    let cleanupTimeoutId: number | undefined;

    function cleanup() {
      if (cleanupTimeoutId !== undefined) {
        window.clearTimeout(cleanupTimeoutId);
      }
      printFrame.remove();
    }

    printFrame.title = "HTML preview PDF export";
    printFrame.setAttribute("aria-hidden", "true");
    printFrame.style.position = "fixed";
    printFrame.style.left = "-10000px";
    printFrame.style.top = "0";
    printFrame.style.width = "794px";
    printFrame.style.height = "1123px";
    printFrame.style.border = "0";
    printFrame.style.opacity = "0";
    printFrame.style.pointerEvents = "none";

    printFrame.onload = async () => {
      try {
        const printWindow = printFrame.contentWindow;

        if (!printWindow) {
          throw new Error("Print frame could not be initialized.");
        }

        await new Promise<void>((requestAnimationFrameResolve) => {
          printWindow.requestAnimationFrame(() => {
            printWindow.requestAnimationFrame(() => requestAnimationFrameResolve());
          });
        });

        printWindow.onafterprint = cleanup;
        printWindow.focus();
        printWindow.print();
        cleanupTimeoutId = window.setTimeout(cleanup, 60_000);
        resolve();
      } catch (error) {
        cleanup();
        reject(error instanceof Error ? error : new Error("Print export failed."));
      }
    };

    document.body.append(printFrame);

    const printDocument = printFrame.contentDocument;
    if (!printDocument) {
      cleanup();
      reject(new Error("Print document could not be initialized."));
      return;
    }

    printDocument.open();
    printDocument.write(buildPrintDocument(input));
    printDocument.close();
  });
}
