### STAGE 1: Build ###
FROM node:14.21.0 as build
WORKDIR /usr/src/app
COPY package.json package-lock.json ./

RUN apt-get update
    # && apt-get install -y \
    #     wget gettext \
    #     curl zip unzip \
    #     python3-pip \
    # && rm -rf /var/lib/apt/lists/*
    # && pip3 install awscli
    
RUN npm ci --no-cache
COPY ./ /usr/src/app
# ARG AWS_PROFILE
# RUN echo "Aws profile is " $AWS_PROFILE
ARG ENVIRONMENT GIT_BRANCH SENTRY_DSN GIT_REVISION UA_ACCOUNTS_APP_URL UA_LOOKER_URL
ARG UA_MIXPANEL_TOKEN UA_CLOUDFRONT_URL UA_HOST_URL UA_LOOKER_MODEL UA_MAINTAINENCE
RUN echo "Git Branch is " $GIT_BRANCH
ENV UA_SENTRY_ENVIRONMENT=${ENVIRONMENT}
ENV UA_SENTRY_RELEASE=${GIT_REVISION}
ENV UA_SENTRY_DSN=${SENTRY_DSN}
ENV UA_ACCOUNTS_APP_URL=${UA_ACCOUNTS_APP_URL}
ENV UA_LOOKER_URL=${UA_LOOKER_URL}
ENV UA_MIXPANEL_TOKEN=${UA_MIXPANEL_TOKEN}
ENV UA_CLOUDFRONT_URL=${UA_CLOUDFRONT_URL}
ENV UA_HOST_URL=${UA_HOST_URL}
ENV UA_LOOKER_MODEL=${UA_LOOKER_MODEL}
ENV UA_MAINTAINENCE=${UA_MAINTAINENCE}

# RUN ls -lrt src/widgets
# RUN npm run build-vis

# COPY .aws /root/.aws

# COPY upload_to_s3.sh /usr/src/app/upload_to_s3.sh
# RUN ./upload_to_s3.sh

RUN npm run build

### STAGE 2: Production Environment ###
FROM nginx:alpine
RUN mkdir -p /usr/share/nginx/html
COPY --from=build /usr/src/app/build /usr/share/nginx/html
COPY --from=build /usr/src/app/nginx.conf.template /etc/nginx/conf.d/nginx.conf.template
CMD ["/bin/sh" , "-c" ,"envsubst < /etc/nginx/conf.d/nginx.conf.template > /etc/nginx/conf.d/default.conf && exec nginx -g 'daemon off;'"]
