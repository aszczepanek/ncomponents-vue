module.exports = {
  configureWebpack: config => {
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
};
