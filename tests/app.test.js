const { setupStrapi, cleanupStrapi } = require("./helpers/strapi.js");

beforeAll(async () => {
  await setupStrapi();
});

afterAll(async (gdfg) => {
  await cleanupStrapi();
});

it("strapi is defined", () => {
  expect(strapi).toBeDefined(); // eslint-disable-line
});
