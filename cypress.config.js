const { defineConfig } = require('cypress');

module.exports = defineConfig({
  // Parte 1: O nome do reporter
  reporter: 'cypress-mochawesome-reporter',

  // Parte 2: As opções do reporter
  reporterOptions: {
    charts: true,
    reportPageTitle: 'Relatório de Testes E-commerce',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },

  e2e: {
    setupNodeEvents(on, config) {
      // Parte 3: O plugin do reporter (ESSENCIAL)
      require('cypress-mochawesome-reporter/plugin')(on);
    },
  },
});