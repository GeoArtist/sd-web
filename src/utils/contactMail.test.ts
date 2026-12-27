import { describe, expect, test } from "vite-plus/test";
import { buildContactMail } from "./contactMail";

const sentAt = new Date("2026-12-25T10:30:00Z");
const message = {
  name: "Jan <b>Kowalski</b>",
  telephone: "+48 123 456 789",
  email: "jan@example.com",
  message: "Dzień dobry,\n<script>alert(1)</script>",
};

describe("buildContactMail", () => {
  test("escapes every field in the HTML body", () => {
    const { html } = buildContactMail(message, sentAt);
    expect(html).toContain("Jan &lt;b&gt;Kowalski&lt;/b&gt;");
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).not.toContain("<script>");
    // the lines of the message stay lines
    expect(html).toContain("Dzień dobry,<br>&lt;script&gt;");
  });

  test("the text body carries the sender's details, not only the message", () => {
    const { text } = buildContactMail(message, sentAt);
    expect(text).toContain("+48 123 456 789");
    expect(text).toContain("jan@example.com");
    expect(text).toContain("<script>alert(1)</script>");
  });

  test("the subject is a single line, whatever the name contains", () => {
    const { subject } = buildContactMail(
      { ...message, name: "Jan\r\nBcc: x@example.com" },
      sentAt,
    );
    expect(subject).not.toMatch(/[\r\n]/);
    expect(subject).toContain("Jan Bcc: x@example.com");
  });

  test("dates the message in Polish time", () => {
    // 10:30 UTC in December is 11:30 in Warsaw
    expect(buildContactMail(message, sentAt).subject).toContain("11:30");
  });

  test("replies go to the sender, when an address was given", () => {
    expect(buildContactMail(message, sentAt).replyTo).toBe("jan@example.com");
    expect(
      buildContactMail({ ...message, email: "" }, sentAt).replyTo,
    ).toBeUndefined();
  });
});
