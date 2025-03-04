const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    "/user/v1",
    createProxyMiddleware({
      target: "http://fna-heimdall.prod.joveo.com:8080", // the target server
      changeOrigin: true, // enable/disable the host header
    })
  );
  app.use(
    "/unified-analytics/v1",
    createProxyMiddleware({
      target: "http://fna-location-service.prod.joveo.com:8070", // the target server
      changeOrigin: true, // enable/disable the host header
    })
  );
  app.use(
    "/unified-service/v1",
    createProxyMiddleware({
      target: "http://unified-service-api.prod.joveo.com:8061", // the target server
      changeOrigin: true, // enable/disable the host header
    })
  );
  app.use(
    "/auth",
    createProxyMiddleware({
      target: "http://localhost:8080", // the target server
      changeOrigin: true, // enable/disable the host header
    })
  );
  app.use(
    "/campaign-management/v1",
    createProxyMiddleware({
      target: "http://fna-campaign-management-api.prod.joveo.com:8069", // the target server
      changeOrigin: true, // enable/disable the host header
    })
  );
  app.use(
    "/publisher-management/v1",
    createProxyMiddleware({
      target: "http://fna-publisher-management.prod.joveo.com:80", // the target server
      changeOrigin: true, // enable/disable the host header
    })
  );
  app.use(
    "/fna-dashboard/v1",
    createProxyMiddleware({
      target: "http://fna-dashboard-service.prod.joveo.com:8079", // the target server
      changeOrigin: true, // enable/disable the host header
    })
  );
  app.use(
    "/jobs-api",
    createProxyMiddleware({
      target: "http://services-jobs-api.prod.joveo.com:80", // the target server
      changeOrigin: true, // enable/disable the host header
      pathRewrite: { "^/jobs-api/": "" },
    })
  );
  app.use(
    "/job-scoring-service/v1",
    createProxyMiddleware({
      target: "http://fna-location-service.prod.joveo.com:8070", // the target server
      changeOrigin: true, // enable/disable the host header
    })
  );
  app.use(
    "/sales-media-planner",
    createProxyMiddleware({
      target: "http://sales-media-planner.staging.joveo.com", // the target server
      changeOrigin: true,
      pathRewrite: { "^/sales-media-planner/": "" },
    })
  );
  app.use(
    "/get_countries_code",
    createProxyMiddleware({
      target: "http://ds-location-service.staging.joveo.com", // the target server
      changeOrigin: true,

      // enable/disable the host header
    })
  );
};
