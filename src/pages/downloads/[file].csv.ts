import type { APIRoute } from "astro";
import { guides } from "../../data/industry-guides";
import { serviceGuides } from "../../data/service-guides";
import { industries, services } from "../../data/procurement";

export function getStaticPaths() {
  const briefs = industries.map(({ name, slug }) => {
    const g = guides[slug];
    return {
      params: { file: slug + "-checklist" },
      props: {
        rows: [
          ["CrossPals", name, "Illustrative buying brief", g.example],
          [
            "Checkpoint",
            "Example requirement",
            "How to verify it",
            "My requirements",
          ],
          ...g.checklist.map((row) => [...row, ""]),
          ["Order quantity", "", "Specify trial and repeat volumes.", ""],
          ["Destination", "", "Name the delivery point and target date.", ""],
          ["Quote basis", "", g.cost, ""],
        ],
      },
    };
  });
  const reports = services.map(({ name, slug }) => {
    const g = serviceGuides[slug];
    return {
      params: { file: slug + "-example" },
      props: {
        rows: [
          ["CrossPals", name, "Illustrative example only", g.example],
          ["Item", "Example finding", "Action or implication", "My notes"],
          ...g.findings.map((row) => [...row, ""]),
          ["Buyer decision", g.decision, "", ""],
          ...g.inputs.map((input) => ["Information needed", input, "", ""]),
        ],
      },
    };
  });
  return [...briefs, ...reports];
}

export const GET: APIRoute = ({ props }) => {
  const rows: string[][] = props.rows;
  const csv = rows
    .map((row) =>
      row.map((value) => '"' + value.replaceAll('"', '""') + '"').join(","),
    )
    .join("\r\n");
  return new Response("\uFEFF" + csv + "\r\n", {
    headers: { "Content-Type": "text/csv; charset=utf-8" },
  });
};
