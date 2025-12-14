jest.mock("../../src/repositories/users.repository");

const repository = require("../../src/repositories/users.repository");
const service = require("../../src/services/users.service");

describe("Users service", () => {
  test("creates user with valid data", async () => {
    repository.save.mockReturnValue({name:"Alice",email:"a@a.com"})
      let emaitza= await service.createUser({name:"Alice",email:"a@a.com"})
      expect(repository.save).toHaveBeenCalledTimes(1);

      expect(repository.save).toHaveBeenCalledWith({name:"Alice",email:"a@a.com"})
// TODO: repository.save deitu dela egiaztatu
    // TODO: emaitza egiaztatu
      expect(emaitza).toEqual({name:"Alice",email:"a@a.com"});
  });

  test("throws error if email is invalid", async () => {
      await expect(
          service.createUser({ name: "Alice", email: "invalid" })
      ).rejects.toThrow("Invalid email");
  });

  test("throws error if name is missing", async () => {

      await expect(
          service.createUser({ name: "", email: "a@a.com" })
      ).rejects.toThrow("Name is required");
  });
  
});
