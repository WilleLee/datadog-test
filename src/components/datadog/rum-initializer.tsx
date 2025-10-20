"use client";

import { useEffect } from "react";
import { datadogRum } from "@datadog/browser-rum";

export default function RUMInitializer() {
  useEffect(() => {
    datadogRum.init({
      applicationId: process.env.NEXT_PUBLIC_DATADOG_RUM_APPLICATION_ID!,
      clientToken: process.env.NEXT_PUBLIC_DATADOG_RUM_CLIENT_TOKEN!,
      site: "us3.datadoghq.com",
      service: "datadog-test-dev",
      env: "development",
      sessionSampleRate: 100,
      sessionReplaySampleRate: 20,
      trackBfcacheViews: true,
      defaultPrivacyLevel: "mask-user-input",
    });
  }, []);
  return null;
}
