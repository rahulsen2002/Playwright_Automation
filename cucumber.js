module.exports = {
  default: {
    paths: ['tests/feature/**/*.feature'],
    requireModule: ['tsx/cjs'],
    require: ['src/fixture/hooks.ts', 'src/steps/**/*.ts'],
    format: ['progress', 'html:reports/cucumber/report.html'],
    publishQuiet: true,
  },
}