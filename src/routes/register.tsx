import { createFileRoute } from "@tanstack/react-router";
import { DemoLogin } from "@/components/jewel/account";
import { PageHeading } from "@/components/jewel/common";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/register")({
  head: () =>
    metadata(
      "Create a Demo Account — JewelFlow",
      "Experience the JewelFlow mock registration screen.",
    ),
  component: () => (
    <>
      <PageHeading eyebrow="WELCOME TO JEWELFLOW" title="A little closer to beautiful" />
      <DemoLogin mode="register" />
    </>
  ),
});
