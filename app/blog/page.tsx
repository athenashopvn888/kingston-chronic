import type { Metadata } from "next";
import BlogContent from "./BlogContent";

export const metadata: Metadata = {
  title: "Cannabis Blog & Guides — Kingston Chronic Dispensary | Scarborough",
  description: "Read the latest strain reviews, dosing guides, and cannabis news from Kingston Chronic Dispensary in Scarborough.",
  alternates: {
    canonical: "https://kingstonchronic.ca/blog",
  },
};

export default function BlogPage() {
  return <BlogContent />;
}
