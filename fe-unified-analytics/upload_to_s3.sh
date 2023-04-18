#!/usr/bin/env bash

set -ex

if [ "${ENVIRONMENT}" = "production" ]; then
  S3_BUCKET_NAME="fe-ua-assets-prod"
elif [ "${ENVIRONMENT}" = "staging" ]; then
  S3_BUCKET_NAME="fe-ua-assets"
# fi

echo "In Upload s3 file ..."

echo $AWS_PROFILE

echo "s3://$S3_BUCKET_NAME/ --recursive --acl public-read --profile $AWS_PROFILE"

aws s3 cp \
  /usr/src/app/dist/ \
  s3://$S3_BUCKET_NAME/ --recursive --acl public-read --profile $AWS_PROFILE
