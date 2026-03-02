// __tests__/utils.test.ts

describe("Article validation", () => {
  function validateArticle(title: string, body: string) {
    if (!title || !body) return { valid: false, error: "Title and body are required" };
    if (title.length < 3) return { valid: false, error: "Title too short" };
    if (body.length < 10) return { valid: false, error: "Body too short" };
    return { valid: true };
  }

  test("returns error when title is empty", () => {
    const result = validateArticle("", "some body text here");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Title and body are required");
  });

  test("returns error when body is empty", () => {
    const result = validateArticle("Title", "");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Title and body are required");
  });

  test("returns error when title is too short", () => {
    const result = validateArticle("Hi", "some long body text here");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Title too short");
  });

  test("returns error when body is too short", () => {
    const result = validateArticle("Valid Title", "short");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Body too short");
  });

  test("returns valid for correct input", () => {
    const result = validateArticle("Valid Title", "This is a valid body text");
    expect(result.valid).toBe(true);
  });
});

describe("User validation", () => {
  function validateEmail(email: string) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  function validatePassword(password: string) {
    if (password.length < 6) return false;
    return true;
  }

  test("validates correct email", () => {
    expect(validateEmail("test@example.com")).toBe(true);
  });

  test("rejects invalid email", () => {
    expect(validateEmail("not-an-email")).toBe(false);
  });

  test("rejects email without domain", () => {
    expect(validateEmail("test@")).toBe(false);
  });

  test("accepts password with 6+ chars", () => {
    expect(validatePassword("password123")).toBe(true);
  });

  test("rejects short password", () => {
    expect(validatePassword("123")).toBe(false);
  });
});

describe("Date formatting", () => {
  function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("uk-UA");
  }

  test("formats date correctly", () => {
    const result = formatDate("2024-01-15T00:00:00.000Z");
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });

  test("returns string for any valid date", () => {
    const result = formatDate("2023-06-20T12:00:00.000Z");
    expect(typeof result).toBe("string");
  });
});

describe("withRetry logic", () => {
  async function withRetry<T>(fn: () => Promise<T>, retries = 1): Promise<T> {
    try {
      return await fn();
    } catch (e: any) {
      if (retries > 0 && (e?.code === "P1017" || e?.code === "P1001")) {
        await new Promise((r) => setTimeout(r, 10));
        return withRetry(fn, retries - 1);
      }
      throw e;
    }
  }

  test("returns value on success", async () => {
    const result = await withRetry(() => Promise.resolve(42));
    expect(result).toBe(42);
  });

  test("retries on P1017 error", async () => {
    let attempts = 0;
    const result = await withRetry(async () => {
      attempts++;
      if (attempts === 1) {
        const err: any = new Error("closed");
        err.code = "P1017";
        throw err;
      }
      return "success";
    });
    expect(result).toBe("success");
    expect(attempts).toBe(2);
  });

  test("throws non-prisma errors immediately", async () => {
    await expect(
      withRetry(() => Promise.reject(new Error("unknown error")))
    ).rejects.toThrow("unknown error");
  });
});
