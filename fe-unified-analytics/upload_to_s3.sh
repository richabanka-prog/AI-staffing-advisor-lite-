#!/usr/bin/env bash

set -ex

# if [ "${ENVIRONMENT}" = "production" ]; then
#   S3_BUCKET_NAME="ene-apply-mobweb-prod"
# elif [ "${ENVIRONMENT}" = "staging" ]; then
#   S3_BUCKET_NAME="ene-apply-mobweb"
# elif [ "${ENVIRONMENT}" = "dev" ]; then
#   S3_BUCKET_NAME="ene-apply-mobweb-dev"
# fi

S3_BUCKET_NAME='fe-ua-assets'

aws s3 cp \
  /usr/src/app/dist/ \
  s3://$S3_BUCKET_NAME/ --recursive --acl public-read \
  --profile $AWS_PROFILE