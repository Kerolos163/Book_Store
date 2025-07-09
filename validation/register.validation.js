const Ajv = require("ajv");
const ajv = new Ajv({ allErrors: true });

const schema = {
  type: "object",
  properties: {
    firstName: { type: "string", minLength: 3, maxLength: 50 },
    lastName: { type: "string", minLength: 3, maxLength: 50 },
    role: { type: "string" },
    email: { type: "string" },
    password: { type: "string", minLength: 6 },
  },
  required: ["firstName", "lastName", "email", "password"],
  additionalProperties: false,
};
const validate = ajv.compile(schema);

module.exports = validate;
