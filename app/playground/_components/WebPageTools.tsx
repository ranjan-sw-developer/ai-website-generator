import { Button } from "@/components/ui/button";
import {
  Code,
  Code2Icon,
  Download,
  Monitor,
  SquareArrowOutUpRight,
  TabletSmartphone,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import ViewCodeBlock from "./ViewCodeBlock";

const HTML_CODE = `
     <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <meta name="description" content="AI Website Builder - Modern TailwindCSS + Flowbite Template">
          <title>AI Website Builder</title>

          <!-- Tailwind CSS -->
          <script src="https://cdn.tailwindcss.com"></script>

          <!-- Flowbite CSS & JS -->
          <link href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.css" rel="stylesheet">
          <script src="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.js"></script>

          <!-- Font Awesome / Lucide -->
          <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>

          <!-- Chart.js -->
          <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
      </head>
      <body id="root">{code}</body>
      </html>
`;

function WebPageTools({
  selectedScreenSize,
  setSelectedScreenSize,
  code,
}: any) {
  const [finalCode, setFinalCode] = useState<string>("");

  useEffect(() => {
    const cleanCode = (HTML_CODE.replace("{code}", code) || "")
      .replaceAll("```html", "")
      .replace("```", "")
      .replaceAll("html", "");

    setFinalCode(cleanCode);
  }, [code]);

  const viewInNewTab = () => {
    if (!finalCode) return;

    const blob = new Blob([finalCode], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    window.open(url, "_blank");
  };

  const downloadCode = () => {
    const blob = new Blob([finalCode], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "index.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-2 shadow rounded-xl w-full flex items-center justify-between">
      <div className="flex gap-2">
        <Button
          variant={"ghost"}
          onClick={() => setSelectedScreenSize("web")}
          className={`${
            selectedScreenSize == "web" ? "border border-primary" : null
          }`}
        >
          <Monitor />
        </Button>
        <Button
          variant={"ghost"}
          onClick={() => setSelectedScreenSize("mobile")}
          className={`${
            selectedScreenSize == "mobile" ? "border border-primary" : null
          }`}
        >
          <TabletSmartphone />
        </Button>
      </div>

      <div className="flex gap-2">
        <Button
          variant={"outline"}
          onClick={viewInNewTab}
          className="cursor-pointer"
        >
          View <SquareArrowOutUpRight />
        </Button>

        <ViewCodeBlock code={finalCode}>
          <Button className="cursor-pointer">
            View <Code2Icon />
          </Button>
        </ViewCodeBlock>

        <Button className="cursor-pointer" onClick={downloadCode}>
          Download <Download />
        </Button>
      </div>
    </div>
  );
}

export default WebPageTools;
