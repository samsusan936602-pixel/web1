const path = require("path");

module.exports = {
  i18n: {
    defaultLocale: "en",
    locales: ["en"]
  },
  localePath: path.resolve("./public/locales"),
  fallbackLng: "en",
  reloadOnPrerender: process.env.NODE_ENV === "development"
};
