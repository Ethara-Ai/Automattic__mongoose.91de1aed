'use strict';

const numberRE = /^\d+$/;

/**
 * Behaves like `Schema#path()`, except for it also digs into arrays without
 * needing to put `.0.`, so `getPath(schema, 'docArr.elProp')` works.
 * @api private
 */

module.exports = function getPath(schema, path, discriminatorValueMap) {
  let schematype = schema.path(path);
  if (schematype != null) {
    return schematype;
  }
  const pieces = path.split('.');
  let cur = '';
  let isArray = false;
  let i = 0;

  while (i < pieces.length) {
    const piece = pieces[i];
    if (isArray && numberRE.test(piece)) {
      i++;
      continue;
    }
    cur = cur.length === 0 ? piece : cur + '.' + piece;

    schematype = schema.path(cur);
    if (schematype?.schema) {
      schema = schematype.schema;
      if (!isArray && schematype.$isMongooseDocumentArray) {
        isArray = true;
      }
      if (discriminatorValueMap && discriminatorValueMap[cur]) {
        schema = schema.discriminators[discriminatorValueMap[cur]] ?? schema;
      }
      cur = '';
      continue;
    } else if (schematype?.instance === 'Mixed') {
      break;
    }
    i++;
  }

  return schematype;
};
