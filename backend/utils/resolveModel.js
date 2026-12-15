const mongoose = require("mongoose");

const resolveModel = (mod, modelName) => {
  if (typeof mod === "function" && typeof mod.create === "function") {
    return mod;
  }
  if (
    mod &&
    typeof mod.default === "function" &&
    typeof mod.default.create === "function"
  ) {
    return mod.default;
  }
  if (mongoose.models && mongoose.models[modelName]) {
    return mongoose.models[modelName];
  }
  return mod;
};

module.exports = resolveModel;
