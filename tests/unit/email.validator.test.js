const isValidEmail = require("../../src/utils/email.validator");

describe("Email validator", () => {
  test("valid email returns true", () => {
    let emaitza= isValidEmail("urtzift13@gmail.com")
      expect(emaitza).toBe(true)
  });

  test("invalid email returns false", () => {
      let emaitza= isValidEmail("alfredo")
      expect(emaitza).toBe(false)  });

  test("empty email returns false", () => {
      let emaitza= isValidEmail("")
      expect(emaitza).toBe(false)
  });

});

