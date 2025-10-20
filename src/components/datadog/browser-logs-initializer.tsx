"use client";

import { useEffect } from "react";
import { datadogLogs } from "@datadog/browser-logs";

const DATADOG_SITE = "us3.datadoghq.com" as const;

export default function BrowserLogsInitializer() {
  useEffect(() => {
    const clientToken = process.env.NEXT_PUBLIC_DATADOG_CLIENT_TOKEN;
    datadogLogs.init({
      clientToken: clientToken!,
      site: DATADOG_SITE,
      forwardErrorsToLogs: true,
      sessionSampleRate: 100,
    });
  }, []);
  return null;
}
