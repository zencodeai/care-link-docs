import {defineConfig,devices} from '@playwright/test';
const port=process.env.CARE_LINK_DOCS_TEST_PORT ?? '4321';
const baseURL=`http://127.0.0.1:${port}/care-link-docs/`;
export default defineConfig({testDir:'./tests/browser',use:{baseURL},webServer:{command:`ASTRO_TELEMETRY_DISABLED=1 pnpm preview --host 127.0.0.1 --port ${port}`,url:baseURL,reuseExistingServer:false},projects:[{name:'desktop',use:{...devices['Desktop Chrome']}},{name:'mobile-chromium',use:{...devices['iPhone 13'],defaultBrowserType:'chromium'}},{name:'firefox',use:{...devices['Desktop Firefox']}},{name:'webkit',use:{...devices['Desktop Safari']}},{name:'mobile-webkit',use:{...devices['iPhone 13']}}]});
