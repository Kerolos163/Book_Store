const Ajv = require("ajv");
const ajv = new Ajv({ allErrors: true });

const schema = {
  type: "object",
  properties: {
    title: {
      type: "string",
      minLength: 3,
      maxLength: 50,
    },
    author: { type: "string" },
    description: { type: "string" },
    price: { type: "number", minimum: 0 },
  },
  required: ["title", "author", "description", "price"],
  additionalProperties: false,
};
const validate = ajv.compile(schema);
module.exports = validate;
