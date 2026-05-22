'use strict';

const addAutoId = require('./addAutoId');

module.exports = function handleIdOption(schema, options) {
  if (options?._id == null) {
    return schema;
  }

  schema = schema.clone();
  if (!options._id) {
    if (!schema.paths['_id']) {
      addAutoId(schema);
      schema.options._id = true;
    }
  } else if (!schema.paths['_id']) {
    schema.remove('_id');
    schema.options._id = false;
  }

  return schema;
};
