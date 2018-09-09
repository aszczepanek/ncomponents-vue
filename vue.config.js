module.exports = {
  configureWebpack: config => {
    if (process.env.NODE_ENV === "production") {
      config.externals = {
        ...config.externals,
        "popper.js": {
          root: "Popper",
          commonjs2: "popper.js",
          commonjs: "popper.js",
          amd: "popper.js"
        }
      };
    }
  }
};
