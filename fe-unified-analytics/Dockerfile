### STAGE 1: Build ###
FROM node:14.21.0 as build
WORKDIR /usr/src/app
COPY package.json package-lock.json .npmrc ./

RUN apt-get update \
    && apt-get install -y \
        wget gettext \
        curl zip unzip \
        python3-pip \
    && rm -rf /var/lib/apt/lists/* \
    && pip3 install awscli
    
ARG CMS_NPM_TOKEN
ENV CMS_NPM_TOKEN=${CMS_NPM_TOKEN}
RUN echo $CMS_NPM_TOKEN    
RUN npm ci --no-cache
COPY ./ /usr/src/app
ARG AWS_PROFILE
RUN echo "Aws profile is " $AWS_PROFILE
ARG ENVIRONMENT GIT_BRANCH SENTRY_DSN
RUN echo "Git Branch is " $GIT_BRANCH
ENV REACT_APP_SENTRY_ENV=${ENVIRONMENT}
ARG GIT_REVISION
ENV REACT_APP_SENTRY_RELEASE=${GIT_REVISION}
RUN npm run build-vis
ENV REACT_APP_SENTRY_DSN=${SENTRY_DSN}

COPY .aws /root/.aws

COPY upload_to_s3.sh /usr/src/app/upload_to_s3.sh
RUN ./upload_to_s3.sh

RUN npm run build

### STAGE 2: Production Environment ###
FROM nginx:alpine
RUN mkdir -p /usr/share/nginx/html
COPY --from=build /usr/src/app/build /usr/share/nginx/html
COPY --from=build /usr/src/app/nginx.conf.template /etc/nginx/conf.d/nginx.conf.template
CMD ["/bin/sh" , "-c" ,"envsubst < /usr/share/nginx/html/assets/config.js > /usr/share/nginx/html/config.js && envsubst < /etc/nginx/conf.d/nginx.conf.template > /etc/nginx/conf.d/default.conf && exec nginx -g 'daemon off;'"]

