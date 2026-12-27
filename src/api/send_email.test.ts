import { beforeEach, describe, expect, test, vi } from "vite-plus/test";

const post = vi.fn();
let forwardedFor: string | null;

vi.mock("nodemailer", () => ({
  default: { createTransport: () => ({ sendMail: post }) },
}));
vi.mock("next/headers", () => ({
  headers: async () => ({ get: () => forwardedFor }),
}));

const message = {
  name: "Jan Testowy",
  email: "jan@example.com",
  telephone: "",
  message: "Dzień dobry",
  sd_confirm: "",
};

let sendMail: (payload: unknown) => Promise<{ status: number }>;

beforeEach(async () => {
  post.mockReset().mockResolvedValue({});
  forwardedFor = "203.0.113.1";
  vi.restoreAllMocks();
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  // the limits live in the module: every test starts with fresh ones
  vi.resetModules();
  ({ sendMail } = await import("./send_email"));
});

const statuses = async (count: number, before?: (index: number) => void) => {
  const result: number[] = [];
  for (let index = 0; index < count; index++) {
    before?.(index);
    result.push((await sendMail(message)).status);
  }
  return result;
};

describe("sendMail", () => {
  test("sends a valid message", async () => {
    expect((await sendMail(message)).status).toBe(200);
    expect(post).toHaveBeenCalledOnce();
    expect(JSON.stringify(post.mock.calls[0])).toContain("Dzień dobry");
  });

  test.each([undefined, null, "x", {}, { ...message, email: "nie-adres" }])(
    "refuses a payload the form would not send: %j",
    async (payload) => {
      expect((await sendMail(payload)).status).toBe(400);
      expect(post).not.toHaveBeenCalled();
    },
  );

  test("drops the message of a bot, with the answer of a sent one", async () => {
    const answer = await sendMail({ ...message, sd_confirm: "https://spam" });
    expect(answer).toEqual(await sendMail(message));
    expect(post).toHaveBeenCalledOnce();
  });

  test("a bot does not use up the limit of its address", async () => {
    for (let index = 0; index < 10; index++) {
      await sendMail({ ...message, sd_confirm: "x" });
    }
    expect((await sendMail(message)).status).toBe(200);
  });

  test("refuses the sixth message of one address, not of another", async () => {
    expect(await statuses(6)).toEqual([200, 200, 200, 200, 200, 429]);
    forwardedFor = "203.0.113.2";
    expect((await sendMail(message)).status).toBe(200);
  });

  test("takes the last address of the header: the others can be made up", async () => {
    const result = await statuses(6, (index) => {
      forwardedFor = `198.51.100.${index}, 203.0.113.1`;
    });
    expect(result.at(-1)).toBe(429);
  });

  test("refuses everyone past the limit of the whole site", async () => {
    const result = await statuses(41, (index) => {
      forwardedFor = `203.0.113.${index}`;
    });
    expect(result.slice(0, 40).every((status) => status === 200)).toBe(true);
    expect(result[40]).toBe(429);
    expect(post).toHaveBeenCalledTimes(40);
  });

  test("a message that could not be sent does not use up the limits", async () => {
    post.mockRejectedValue(new Error("connection refused"));
    expect(await statuses(12)).toEqual(Array(12).fill(500));
    expect(console.error).toHaveBeenCalledOnce();
    post.mockResolvedValue({});
    expect(await statuses(6)).toEqual([200, 200, 200, 200, 200, 429]);
  });

  test("failures without end are stopped", async () => {
    post.mockRejectedValue(new Error("connection refused"));
    // twenty are forgiven, then five more count
    expect(await statuses(26)).toEqual([...Array(25).fill(500), 429]);
    expect(post).toHaveBeenCalledTimes(25);
  });

  test("a refusal for the whole site does not use up the limit of the sender", async () => {
    vi.useFakeTimers({ now: 0 });
    await statuses(40, (index) => {
      forwardedFor = `203.0.113.${index}`;
    });
    forwardedFor = "198.51.100.7";
    vi.setSystemTime(55 * 60_000);
    expect(await statuses(5)).toEqual(Array(5).fill(429));
    // the hour of the site is over, the ten minutes of the sender are not
    vi.setSystemTime(61 * 60_000);
    expect(await statuses(5)).toEqual(Array(5).fill(200));
    vi.useRealTimers();
  });

  test("messages still on their way count", async () => {
    let fail = () => {};
    post.mockReturnValue(
      new Promise((_, reject) => (fail = () => reject(new Error("timeout")))),
    );
    const waiting = Array.from({ length: 5 }, () => sendMail(message));
    expect((await sendMail(message)).status).toBe(429);
    fail();
    expect((await Promise.all(waiting)).map(({ status }) => status)).toEqual(
      Array(5).fill(500),
    );
  });

  test("reports a failure of the mail server and logs no personal data", async () => {
    post.mockRejectedValue(new Error("connection refused"));
    expect((await sendMail(message)).status).toBe(500);
    const log = JSON.stringify(vi.mocked(console.error).mock.calls);
    expect(log).toContain("connection refused");
    expect(log).not.toMatch(/Jan Testowy|jan@example\.com|Dzień dobry/);
  });
});
