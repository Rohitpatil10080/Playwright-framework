const { faker } = require("@faker-js/faker");

function generateUser() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    zip: faker.location.zipCode()
  };
}

module.exports = { generateUser };