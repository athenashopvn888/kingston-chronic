import type { Metadata } from "next";
import DeliveryContent from "./DeliveryContent";

export const metadata: Metadata = {
  title: "Delivery Coming Soon — Kingston Chronic Dispensary | Scarborough",
  description: "Get notified when Kingston Chronic Dispensary launches same-day weed delivery across Scarborough and surrounding areas.",
  alternates: {
    canonical: "https://kingstonchronic.ca/delivery",
  },
};

export default function DeliveryPage() {
  return <DeliveryContent />;
}
