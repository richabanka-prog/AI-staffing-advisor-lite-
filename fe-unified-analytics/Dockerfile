### STAGE 1: Build

ARG ENVIRONMENT=staging

FROM node:18.20.6 AS build-staging
ENV UA_ACCOUNTS_APP_URL=https://accounts.staging.joveo.com
ENV UA_LOOKER_URL=looker.analytics.joveo.com
ENV UA_MIXPANEL_TOKEN=6764d1db07e0c65ec6e6cbe52ba4fcb1
ENV UA_CLOUDFRONT_URL=https://doltff1luzi93.cloudfront.net
ENV UA_HOST_URL=https://analytics.staging.joveo.com
ENV UA_MAINTAINENCE=false
ENV UA_CONVERSATIONAL_BOT_ID=e206cdd4-cec5-4acc-929f-e43c800fb2d5


FROM node:18.20.6 AS build-production
ENV UA_ACCOUNTS_APP_URL=https://accounts.joveo.com
ENV UA_LOOKER_URL=looker.analytics.joveo.com
ENV UA_MIXPANEL_TOKEN=f7634de8e7c304c0ed5f4d1e9ebc171a
ENV UA_CLOUDFRONT_URL=https://doltff1luzi93.cloudfront.net
ENV UA_HOST_URL=https://analytics.joveo.com
ENV UA_MAINTAINENCE=false
ENV UA_CONVERSATIONAL_BOT_ID=1d120fc8-3a99-4abb-8de0-14c17dad11c0


FROM build-${ENVIRONMENT} AS final-build
RUN echo $UA_ACCOUNTS_APP_URL
RUN echo $UA_LOOKER_URL
RUN echo $UA_MIXPANEL_TOKEN
RUN echo $UA_CLOUDFRONT_URL
RUN echo $UA_HOST_URL
RUN echo $UA_MAINTAINENCE
RUN echo $UA_CONVERSATIONAL_BOT_ID

WORKDIR /usr/src/app
COPY package.json package-lock.json .npmrc ./
ARG CMS_NPM_TOKEN
ENV CMS_NPM_TOKEN=${CMS_NPM_TOKEN}
RUN echo $CMS_NPM_TOKEN   
RUN apt-get update
RUN npm ci
COPY ./ /usr/src/app

# RUN export NODE_OPTIONS=--max-old-space-size=4096
RUN npm run format:check
RUN npm run build

### STAGE 2: Production Environment ###
FROM nginx:alpine
RUN mkdir -p /usr/share/nginx/html
COPY --from=final-build /usr/src/app/build /usr/share/nginx/html
COPY --from=final-build /usr/src/app/nginx.conf.template /etc/nginx/conf.d/nginx.conf.template
CMD ["/bin/sh" , "-c" ,"envsubst < /etc/nginx/conf.d/nginx.conf.template > /etc/nginx/conf.d/default.conf && exec nginx -g 'daemon off;'"]
