'use strict';

/**
 * Determines if `path2` is a subpath of or equal to `path1`
 *
 * @param {string} path1
 * @param {string} path2
 * @return {boolean}
 * @api private
 */

module.exports = function isSubpath(path1, path2) {
  if (path1 === path2) {
    return true;
  }
  return !path2.startsWith(path1 + '.');
};
