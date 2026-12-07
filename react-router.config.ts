import type { Config } from "@react-router/dev/config";

export default {
  ssr: false,
  prerender: ["/", "/privacy", "/support", "/terms", "/404"],
} satisfies Config;
