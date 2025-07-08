const Ajv = require("ajv");
const ajv = new Ajv({ allErrors: true });

const schema = {
  type: "object",
  properties: {
    firstName: { type: "string", minLength: 3, maxLength: 50 },
    lastName: { type: "string", minLength: 3, maxLength: 50 },
    email: { type: "string" },
  },
  required: ["firstName", "lastName", "email"],
  additionalProperties: false,
};
const validate = ajv.compile(schema);

module.exports = validate;
