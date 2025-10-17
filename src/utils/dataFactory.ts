// Moved from project root to src/utils/dataFactory.ts
import { faker } from '@faker-js/faker';

export type UserInput = {
  firstName?: string;
  lastName?: string;
  email?: string;
};

export function seedFaker(seed: number) {
  faker.seed(seed);
}

export function buildUser(input: UserInput = {}) {
  return {
    firstName: input.firstName ?? faker.person.firstName(),
    lastName: input.lastName ?? faker.person.lastName(),
    email: input.email ?? faker.internet.email().toLowerCase(),
  };
}
