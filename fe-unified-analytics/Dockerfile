### STAGE 1: Build ###
FROM node:14.18.0 as build
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm install --no-cache --production
COPY ./ /usr/src/app
ARG ENVIRONMENT
ENV REACT_APP_SENTRY_ENV=${ENVIRONMENT}
ARG GIT_REVISION
ENV REACT_APP_SENTRY_RELEASE=${GIT_REVISION}
RUN npm run build

# COPY upload_to_s3.sh /usr/src/app/upload_to_s3.sh
# RUN ./upload_to_s3.sh

### STAGE 2: Production Environment ###
FROM nginx:alpine
RUN mkdir -p /usr/share/nginx/html
COPY --from=build /usr/src/app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
CMD ["/bin/sh" , "-c" ,"envsubst < /usr/src/app/build/manage-token.html > /usr/share/nginx/html/manage-token.html && exec nginx -g 'daemon off;'"]

