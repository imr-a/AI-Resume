const mongoose = require("mongoose");

const isMongooseModel = (candidate) =>
  Boolean(
    candidate &&
      typeof candidate === "function" &&
      typeof candidate.findOne === "function" &&
      typeof candidate.create === "function"
  );

const extractModel = (mod, modelName) => {
  if (isMongooseModel(mod)) return mod;
  if (mod && isMongooseModel(mod.default)) return mod.default;
  if (mod && mod.default && isMongooseModel(mod.default.default)) {
    return mod.default.default;
  }
  if (mod && isMongooseModel(mod[modelName])) return mod[modelName];
  if (mongoose.models && isMongooseModel(mongoose.models[modelName])) {
    return mongoose.models[modelName];
  }
  return null;
};

const resolveModel = (modOrLoader, modelName) => {
  const getTarget = () => {
    if (mongoose.models && isMongooseModel(mongoose.models[modelName])) {
      return mongoose.models[modelName];
    }

    const loaded =
      typeof modOrLoader === "function" && !modOrLoader.modelName
        ? modOrLoader()
        : modOrLoader;

    const resolved = extractModel(loaded, modelName);
    if (resolved) {
      return resolved;
    }

    console.error("Failed to resolve Mongoose model:", {
      modelName,
      loadedType: typeof loaded,
      loadedKeys:
        loaded && typeof loaded === "object" ? Object.keys(loaded) : null,
      registeredModels: Object.keys(mongoose.models || {}),
    });
    return loaded;
  };

  const proxyTarget = function () {};
  return new Proxy(proxyTarget, {
    get(_target, prop) {
      const model = getTarget();
      const value = model[prop];
      return typeof value === "function" ? value.bind(model) : value;
    },
    construct(_target, args, newTarget) {
      const model = getTarget();
      return Reflect.construct(
        model,
        args,
        newTarget === proxyTarget ? model : newTarget
      );
    },
    apply(_target, thisArg, args) {
      const model = getTarget();
      return Reflect.apply(model, thisArg, args);
    },
  });
};

module.exports = resolveModel;
