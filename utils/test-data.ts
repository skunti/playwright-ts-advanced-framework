import { faker } from "@faker-js/faker";

export const TestData = {
  newUser: {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    username: faker.internet.userName(),
    password: "demo123"
  }
};
