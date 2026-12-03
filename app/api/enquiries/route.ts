import { createEnquiry } from "@/db/dashboard";
import { notifyNewEnquiry } from "@/lib/admin-notifications";
import { verifyTurnstile } from "@/lib/turnstile";
import type { FieldErrors } from "@/lib/field-errors";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Record<string, unknown>;

    if (clean(payload.website, 120)) {
      return Response.json({ ok: true }, { status: 201 });
    }

    const verification = await verifyTurnstile(
      request,
      payload.turnstileToken,
      "enquiry",
    );
    if (!verification.ok) {
      return Response.json(
        { error: "Please complete the security check and try again." },
        { status: 400 },
      );
    }

    const parentName = clean(payload.parentName, 120);
    const email = clean(payload.email, 160).toLowerCase();
    const phone = clean(payload.phone, 60);
    const childAge = clean(payload.childAge, 40);
    const yearGroup = clean(payload.yearGroup, 80);
    const message = clean(payload.message, 1200);

    const fieldErrors: FieldErrors = {};
    if (!parentName) fieldErrors.parentName = "Enter the parent or guardian’s name.";
    if (!EMAIL_PATTERN.test(email)) fieldErrors.email = "Enter a full email address, such as name@example.com.";
    if (!phone) fieldErrors.phone = "Enter a phone number.";
    if (!childAge) fieldErrors.childAge = "Enter your child’s age.";
    if (!yearGroup) fieldErrors.yearGroup = "Enter the current or intended year group.";
    if (!message) fieldErrors.message = "Tell us how we can help.";
    if (Object.keys(fieldErrors).length) {
      return Response.json(
        { error: "Please check the highlighted fields.", fieldErrors },
        { status: 400 },
      );
    }

    const enquiryId = await createEnquiry({
      parentName,
      email,
      phone,
      childAge,
      yearGroup,
      message,
    });

    await notifyNewEnquiry({
      parentName,
      email,
      phone,
      childAge,
      yearGroup,
      message,
    });

    return Response.json({ ok: true, enquiryId }, { status: 201 });
  } catch {
    return Response.json(
      {
        error:
          "We could not submit your enquiry. Please call or email the school.",
      },
      { status: 500 },
    );
  }
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}
