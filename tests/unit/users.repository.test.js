const repository = require("../../src/repositories/users.repository");

describe("Users repository", () => {
  beforeEach(() => {
    repository.reset()
  });

  test("save stores a user", () => {
  repository.save("urtzi")
      const users= repository.findAll()
      expect(users.length).toBe(1)
  });

  test("findAll returns multiple users", () => {
      repository.save("urtzi1")
      repository.save("urtzi2")
      repository.save("urtzi3")
      const users= repository.findAll()
      expect(users.length).toBe(3)
  });
});

