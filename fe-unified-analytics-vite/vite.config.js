import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build',
  },
  server: {
    port: 3000,
    proxy: {
      "/user/v1": {
        target: "http://fna-heimdall.staging.joveo.com:8080",
        changeOrigin: true,
        secure: false
      },
      "/unified-analytics/v1": {
        target: "http://fna-location-service.staging.joveo.com:8070",
        changeOrigin: true,
        secure: false
      },
      "/auth": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false
      },
      "/campaign-management/v1": {
        target: "http://fna-campaign-management-api.staging.joveo.com:8069",
        changeOrigin: true,
        secure: false
      },
      "/publisher-management/v1": {
        target: "http://fna-publisher-management.staging.joveo.com:80",
        changeOrigin: true,
        secure: false
      },
      "/fna-dashboard/v1": {
        target: "http://fna-dashboard-service.staging.joveo.com:8079",
        changeOrigin: true,
        secure: false
      },
      "/jobs-api": {
        target: "http://services-jobs-api.staging.joveo.com:80",
        changeOrigin: true,
        secure: false,
        pathRewrite: { "^/jobs-api/": "" },
      },
      "/job-scoring-service/v1": {
        target: "http://fna-location-service.staging.joveo.com:8070",
        changeOrigin: true,
        secure: false
      }
    },
  },
})
