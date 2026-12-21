import { createFileRoute } from "@tanstack/react-router";
import { DemoLogin } from "@/components/jewel/account";
import { PageHeading } from "@/components/jewel/common";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/forgot-password")({
  head: () =>
    metadata(
      "Password Reset Demo — JewelFlow",
      "Preview the password reset experience. No real email is sent.",
    ),
  component: () => (
    <>
      <PageHeading eyebrow="A FRESH START" title="Let’s find your way back" />
      <DemoLogin mode="forgot" />
    </>
  ),
});
