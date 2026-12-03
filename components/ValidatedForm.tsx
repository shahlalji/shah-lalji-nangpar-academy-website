"use client";

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type FormEvent,
} from "react";
import type { FieldErrors } from "@/lib/field-errors";

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
type Issue = { field: Field; label: string; message: string; id: string };
export type ReportFieldErrors = (errors: FieldErrors) => void;

type Props = Omit<ComponentProps<"form">, "onSubmit" | "ref"> & {
  onSubmit?: (event: FormEvent<HTMLFormElement>, reportErrors: ReportFieldErrors) => void | Promise<void>;
};

export function ValidatedForm({ children, onSubmit, onInput, onReset, ...props }: Props) {
  const id = useId();
  const [issues, setIssues] = useState<Issue[]>([]);
  const focusTarget = useRef<Field | null>(null);

  useLayoutEffect(() => {
    const originals = issues.map(({ field, id }) => {
      const describedBy = field.getAttribute("aria-describedby");
      const invalid = field.getAttribute("aria-invalid");
      field.setAttribute("aria-describedby", [describedBy, id].filter(Boolean).join(" "));
      field.setAttribute("aria-invalid", "true");
      return { field, describedBy, invalid };
    });
    if (focusTarget.current) focusField(focusTarget.current);
    focusTarget.current = null;
    return () => {
      for (const { field, describedBy, invalid } of originals) {
        if (describedBy === null) field.removeAttribute("aria-describedby");
        else field.setAttribute("aria-describedby", describedBy);
        if (invalid === null) field.removeAttribute("aria-invalid");
        else field.setAttribute("aria-invalid", invalid);
      }
    };
  }, [issues]);

  function showIssues(issuesToShow: Omit<Issue, "id">[]) {
    focusTarget.current = issuesToShow[0]?.field ?? null;
    setIssues(issuesToShow.map((issue, index) => ({ ...issue, id: `${id}-issue-${index}` })));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const fields = Array.from(form.elements).flatMap((field) =>
      isField(field) && field.willValidate ? [field] : [],
    );
    const invalidFields = fields.flatMap((field) => {
      const message = getValidationMessage(field);
      return message ? [{ field, label: getLabel(field), message }] : [];
    });

    if (invalidFields.length) {
      event.preventDefault();
      showIssues(invalidFields);
      return;
    }

    setIssues([]);
    return onSubmit?.(event, (errors) => {
      if (!form.isConnected) return;
      showIssues(fields.flatMap((field) => {
        const message = errors[field.name];
        return message ? [{ field, label: getLabel(field), message }] : [];
      }));
    });
  }

  return (
    <form
      {...props}
      ref={(form) => { if (form) form.noValidate = true; }}
      onSubmit={submit}
      onInput={(event) => {
        const field = event.target;
        if (issues.some((issue) => issue.field === field)) {
          setIssues((current) => current.filter((issue) => issue.field !== field));
        }
        onInput?.(event);
      }}
      onReset={(event) => { setIssues([]); onReset?.(event); }}
    >
      {issues.length ? (
        <div role="alert" className="border-l-4 border-school-red bg-red-50 p-4 text-sm normal-case tracking-normal text-red-950">
          <p className="font-bold">Please check the highlighted fields.</p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            {issues.map(({ field, label, message, id }) => (
              <li key={id} id={id}>
                <button type="button" onClick={() => focusField(field)} className="text-left underline underline-offset-2">
                  {label}: {message}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {children}
    </form>
  );
}

function isField(value: unknown): value is Field {
  return value instanceof HTMLInputElement || value instanceof HTMLTextAreaElement || value instanceof HTMLSelectElement;
}

function focusField(field: Field) {
  for (let details = field.closest("details"); details; details = details.parentElement?.closest("details") ?? null) {
    details.open = true;
  }
  field.focus();
}

function getLabel(field: Field) {
  const label = field.labels?.item(0);
  const span = label?.querySelector(":scope > span")?.textContent?.trim();
  const text = Array.from(label?.childNodes ?? [])
    .filter((node) => node.nodeType === Node.TEXT_NODE)
    .map((node) => node.textContent?.trim()).filter(Boolean).join(" ");
  return field.getAttribute("aria-label") || span || text || field.name || "This field";
}

function getValidationMessage(field: Field) {
  if (field.validity.badInput) return "Enter a complete, valid value.";
  if (field.validity.valueMissing || (field.required && field.type !== "password" && !field.value.trim())) {
    return field.type === "file" ? "Choose a file." : "This field is required.";
  }
  if (field.validity.patternMismatch && field.title) return field.title;
  if (!field.validity.valid) return field.validationMessage || "Check the format of this field.";
  if (field instanceof HTMLTextAreaElement || (field instanceof HTMLInputElement && field.type === "text")) {
    const length = field.value.trim().length;
    if (field.minLength > 0 && (length > 0 || field.required) && length < field.minLength) {
      return `Enter at least ${field.minLength} characters.`;
    }
  }

  if (field instanceof HTMLInputElement && field.type === "file" && field.accept) {
    const accepted = field.accept.toLowerCase().split(",").map((value) => value.trim()).filter(Boolean);
    if (Array.from(field.files ?? []).some((file) => !accepted.some((type) => (
      type.startsWith(".") ? file.name.toLowerCase().endsWith(type)
        : type.endsWith("/*") ? file.type.startsWith(type.slice(0, -1)) : file.type === type
    )))) return "Choose a file in one of the supported formats.";
  }
  return "";
}
