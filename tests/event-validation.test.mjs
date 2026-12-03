import assert from "node:assert/strict";
import test from "node:test";
import { parseEventInput } from "../lib/dashboard-content.ts";

const event = {
  title: "School Sports Day",
  summary: "The annual sports day.",
  description: "Families are welcome to attend.",
  location: "Sports field",
  image: "/images/school/campus-assembly.webp",
  alt: "Pupils on the sports field",
  startsAt: "2027-02-12T09:00",
  endsAt: "2027-02-12T12:00",
};

test("a completed event generates its web address and saves dates in Nairobi time", () => {
  const { input } = parseEventInput(event);
  assert.equal(input.slug, "school-sports-day");
  assert.equal(input.startsAt, "2027-02-12T06:00:00.000Z");
  assert.equal(input.endsAt, "2027-02-12T09:00:00.000Z");
});

test("editing an existing event preserves timezone-aware times and accepts no end time", () => {
  const { input } = parseEventInput({
    ...event,
    slug: "sports-day",
    startsAt: "2027-02-12T06:00:00+00:00",
    endsAt: "",
    status: "published",
  });
  assert.equal(input.startsAt, "2027-02-12T06:00:00.000Z");
  assert.equal(input.endsAt, null);
  assert.equal(input.status, "published");
});

test("an earlier end time is reported against the end field only", () => {
  const { fieldErrors } = parseEventInput({ ...event, endsAt: "2027-02-12T08:59" });
  assert.deepEqual(Object.keys(fieldErrors), ["endsAt"]);
  assert.match(fieldErrors.endsAt, /end must be on or after the start/i);
});

test("invalid calendar dates cannot roll over into another day", () => {
  const { fieldErrors } = parseEventInput({ ...event, startsAt: "2027-02-30T09:00" });
  assert.deepEqual(Object.keys(fieldErrors), ["startsAt"]);
});

test("each missing or invalid field is identified by name", () => {
  const { fieldErrors } = parseEventInput({ ...event, slug: "bad web address", location: " ", image: "", alt: "" });
  assert.deepEqual(Object.keys(fieldErrors).sort(), ["alt", "imageFile", "location", "slug"]);
});

test("the client can validate a new event before uploading its image", () => {
  const payload = { ...event, image: "" };
  assert.ok(parseEventInput(payload, { hasPendingImage: true }).input);
  assert.ok(parseEventInput(payload).fieldErrors.imageFile);
});
