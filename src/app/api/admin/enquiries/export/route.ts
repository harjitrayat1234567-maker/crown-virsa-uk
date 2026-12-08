import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readStore } from "@/lib/store";

function csvEscape(val: string | undefined): string {
  const s = (val || "").replace(/"/g, '""');
  return `"${s}"`;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  const store = await readStore();
  const headers = [
    "Reference",
    "Kind",
    "Status",
    "Created At",
    "Contact Name",
    "Company",
    "Email",
    "Phone",
    "Services",
    "Event Type",
    "Event Date",
    "Preferred Time",
    "Location",
    "Postcode",
    "Guest Count",
    "Budget (GBP)",
    "Requirements",
  ];

  const rows = store.enquiries.map((e) =>
    [
      e.reference,
      e.kind,
      e.status,
      e.createdAt,
      e.contactName,
      e.companyName || "",
      e.email,
      e.phone,
      e.services.join("; "),
      e.eventType,
      e.eventDate,
      e.preferredTime,
      e.location,
      e.postcode,
      e.guestCount,
      e.budgetGbp,
      e.requirements,
    ]
      .map(csvEscape)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="crown-virsa-enquiries.csv"`,
    },
  });
}
