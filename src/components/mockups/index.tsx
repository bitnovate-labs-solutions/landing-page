import { DashboardMockup } from "./DashboardMockup";
import { AnalyticsMockup } from "./AnalyticsMockup";
import { WorkflowMockup } from "./WorkflowMockup";
import type { MockupType } from "@/lib/types";

const mockupMap = {
  dashboard: DashboardMockup,
  analytics: AnalyticsMockup,
  workflow: WorkflowMockup,
} as const;

export function ProductMockup({
  type,
  className,
}: {
  type: MockupType;
  className?: string;
}) {
  const Component = mockupMap[type];
  return <Component className={className} />;
}

export { DashboardMockup, AnalyticsMockup, WorkflowMockup };
