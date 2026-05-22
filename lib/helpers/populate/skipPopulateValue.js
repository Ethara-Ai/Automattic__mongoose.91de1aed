'use strict';

module.exports = function SkipPopulateValue(val) {
  if (!(this instanceof SkipPopulateValue)) {
    this.val = val;
    return this;
  }

  return new SkipPopulateValue(val);
};
