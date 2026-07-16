import { Check } from "lucide-react";

export const pricingPlans = [
  {
    title: "Starter",
    price: "$0",
    description: "Perfect for beginners",
    featured: false,
    features: [
      "Website Builder",
      "Landing Pages",
      "1 Custom Domain",
      "Email Support",
    ],
    button: "Start Free",
  },
  {
    title: "Pro",
    price: "$29",
    description: "Most Popular",
    featured: true,
    features: [
      "Unlimited Websites",
      "Funnels",
      "CRM",
      "Course Builder",
      "Priority Support",
    ],
    button: "Get Started",
  },
  {
    title: "Business",
    price: "$99",
    description: "For Agencies",
    featured: false,
    features: [
      "Everything in Pro",
      "Unlimited Team Members",
      "White Label",
      "Advanced Analytics",
    ],
    button: "Contact Sales",
  },
];

export { Check };