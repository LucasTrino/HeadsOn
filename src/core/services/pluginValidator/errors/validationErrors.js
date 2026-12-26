
const ValidationErrors = {
  required: (ctx) =>
    `${ctx}: field is required`,

  mustBeArray: (ctx) =>
    `${ctx}: must be an array`,

  nonEmptyString: (ctx) =>
    `${ctx}: must be a non-empty string`,

  invalidType: (ctx, expected) =>
    `${ctx}: invalid type — expected ${expected}`,

  invalidFormat: (ctx, expected) =>
    `${ctx}: invalid format — expected ${expected}`,

  cannotBeEmpty: (ctx) =>
    `${ctx}: cannot be empty`
};

export default ValidationErrors;
