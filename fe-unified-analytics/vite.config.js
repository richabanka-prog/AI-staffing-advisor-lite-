import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from 'tailwindcss'
import dsv from '@rollup/plugin-dsv'
import dns from 'dns'

dns.setDefaultResultOrder('ipv4first')

export default defineConfig({
  plugins: [react(), tailwindcss(), dsv()],
  build: {
    outDir: "build",
    commonjsOptions: { transformMixedEsModules: true },
    // target: "esnext",
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "highcharts", "highcharts-react-official"],
        },
      }
    }
  },
  envPrefix: "UA_",
  server: {
    port: 3000,


    proxy: {
      "/user/v1": {
        target: "http://fna-heimdall.prod.joveo.com:8080",
        changeOrigin: true,
        secure: false,
      },
      "/unified-analytics/v1": {
        target: "http://fna-location-service.prod.joveo.com:8070",
        changeOrigin: true,
        secure: false,
      },
      "/unified-service/v1": {
        target: "http://unified-service-pre-prod.prod.joveo.com:8061",
        //target:"http://unified-service-sa-esb.prod.joveo.com:8061",
        changeOrigin: true,
        secure: false,
      },
      "/auth": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false,
      },
      "/campaign-management/v1": {
        target: "http://fna-campaign-management-api.prod.joveo.com:8069",
        changeOrigin: true,
        secure: false,
      },
      "/publisher-management/v1": {
        target: "http://fna-publisher-management.prod.joveo.com:80",
        changeOrigin: true,
        secure: false,
      },
      "/fna-dashboard/v1": {
        target: "http://fna-dashboard-service.prod.joveo.com:8079",
        changeOrigin: true,
        secure: false,
      },
      "/jobs-api": {
        target: "http://services-jobs-api.prod.joveo.com:80",
        changeOrigin: true,
        secure: false,
        pathRewrite: { "^/jobs-api/": "" },
      },
      "/job-scoring-service/v1": {
        target: "http://fna-location-service.prod.joveo.com:8070",
        changeOrigin: true,
        secure: false,
      },
      "/smp/api/v1": {
        target: "https://sales-media-planner.staging.joveo.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/smp/, ""),
      },
      "/conversational": {
        target: "https://conversational-analytics-service.prod.joveo.com",
        changeOrigin: true,
        // secure: false,
        rewrite: path => path.replace(/^\/conversational/, '')
      },
    },
  },
});
