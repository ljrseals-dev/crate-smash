module.exports = {
  testDir: './tests',
  webServer: { command: 'npx http-server . -p 8080 -c-1', port: 8080, reuseExistingServer: true },
  use: { baseURL: 'http://localhost:8080', launchOptions: { args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] } }
};
