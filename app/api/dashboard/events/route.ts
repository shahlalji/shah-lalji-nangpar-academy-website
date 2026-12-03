import { createEvent, getDashboardSnapshot } from "@/db/dashboard";
import { parseEventInput } from "@/lib/dashboard-content";
import { requireDashboardApiUser } from "@/lib/dashboard-auth";
import { resolveDashboardImage } from "@/lib/dashboard-storage";

export async function GET() {
  const access = await requireDashboardApiUser();
  if (access.error) return access.error;
  try {
    return Response.json({ events: (await getDashboardSnapshot()).events });
  } catch {
    return Response.json(
      { error: "Upcoming Events is not ready. Run supabase/setup.sql again." },
      { status: 503 },
    );
  }
}

export async function POST(request: Request) {
  const access = await requireDashboardApiUser();
  if (access.error || !access.user) return access.error;
  try {
    const payload = (await request.json()) as Record<string, unknown>;
    const objectPath = String(payload.imageObjectPath ?? "");
    if (objectPath) {
      const publicUrl = await resolveDashboardImage(objectPath, "events");
      if (!publicUrl) {
        const error = "The uploaded event image could not be verified.";
        return Response.json({ error, fieldErrors: { imageFile: error } }, { status: 400 });
      }
      payload.image = publicUrl;
    }
    const parsed = parseEventInput(payload);
    if ("fieldErrors" in parsed) {
      return Response.json(
        { error: "Please check the highlighted event fields.", fieldErrors: parsed.fieldErrors },
        { status: 400 },
      );
    }
    const event = await createEvent(parsed.input, access.user.id);
    return Response.json({ event }, { status: 201 });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "23505") {
      const message = "An event already uses this web address. Enter a different one.";
      return Response.json(
        { error: message, fieldErrors: { slug: message } },
        { status: 409 },
      );
    }
    return Response.json(
      { error: "The event could not be saved. Run supabase/setup.sql if Events is new." },
      { status: 500 },
    );
  }
}
