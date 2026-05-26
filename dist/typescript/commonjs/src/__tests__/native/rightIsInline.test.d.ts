/**
 * In these tests, we intentionally pass invalid style values (objects with VAR_SYMBOL)
 * to test that the runtime filtering works correctly. We use `as any` to bypass
 * TypeScript's type checking since we're specifically testing edge cases where
 * invalid types might be passed at runtime.
 *
 * This is a legitimate use of `any` in test code where we need to verify
 * runtime behavior with intentionally malformed data.
 */
export {};
//# sourceMappingURL=rightIsInline.test.d.ts.map