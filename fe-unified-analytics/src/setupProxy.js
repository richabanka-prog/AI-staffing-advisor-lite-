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
      target: "http://fna-heimdall.prod.joveo.com:8080", // the target server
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
      target: "http://campaign-management.prod.joveo.com:8069", // the target server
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
};
