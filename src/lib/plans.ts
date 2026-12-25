export interface PlanItem {
  code: "free" | "starter" | "growth" | "custom";
  name: string;
  price: string;
  storage: string;
  summary: string;
}

export const PLANS: PlanItem[] = [
  {
    code: "free",
    name: "Free",
    price: "₹0",
    storage: "5 GB",
    summary: "Assigned automatically on sign-up for initial workspace storage.",
  },
  {
    code: "starter",
    name: "Starter",
    price: "₹999",
    storage: "15 GB",
    summary: "Planned allowance for growing document repositories.",
  },
  {
    code: "growth",
    name: "Growth",
    price: "₹2,999",
    storage: "30 GB",
    summary: "Planned allowance for broader team document collections.",
  },
  {
    code: "custom",
    name: "Custom",
    price: "Contact us",
    storage: "Custom",
    summary: "Negotiated storage and workspace requirements.",
  },
];