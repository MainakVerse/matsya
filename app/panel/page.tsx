import { redirect } from "next/navigation";

// /panel has no content of its own — land on the Dashboard.
export default function PanelIndexPage() {
  redirect("/panel/dashboard");
}
