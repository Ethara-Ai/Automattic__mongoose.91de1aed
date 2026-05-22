'use strict';

/**
 * Find the `strict` mode setting for the deepest subdocument along a given path
 * to ensure we have the correct default value for `strict`. When setting values
 * underneath a subdocument, we should use the subdocument's `strict` setting by
 * default, not the top-level document's.
 *
 * @param {Schema} schema
 * @param {string[]} parts
 * @returns {boolean | 'throw' | undefined}
 */

module.exports = function getSubdocumentStrictValue(schema, parts) {
  if (parts.length === 1) {
    return undefined;
  }
  let cur = parts[0];
  let strict = undefined;
  let i = 0;
  while (i < parts.length - 1) {
    const curSchemaType = schema.path(cur);
    if (curSchemaType?.schema) {
      strict = curSchemaType.schema.options.strict;
      schema = curSchemaType.schema;
      cur = curSchemaType.$isMongooseDocumentArray && !isNaN(parts[i + 1]) ? '' : parts[i + 1];
      ++i;
    } else {
      cur += cur.length ? ('.' + parts[i + 1]) : parts[i + 1];
      ++i;
      if (i >= parts.length - 1) {
        break;
      }
    }
  }

  return strict;
};
