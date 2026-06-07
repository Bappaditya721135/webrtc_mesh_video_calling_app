const fp = require("fastify-plugin");
const models = require("../models"); // your models/index.js

async function modelsPlugin(fastify, options) {
  // Attach all models
  fastify.decorate("models", models);

  // Optional: also attach sequelize separately
  fastify.decorate("db", models.sequelize);
}

module.exports = fp(modelsPlugin);