#!/usr/bin/env bash

set -ex

outDir="/usr/src/app/dist/"
echo "Git branch is .... $GIT_BRANCH, Uploading files by renaming"
if [[ $GIT_BRANCH == "staging-"* ]] || [[ $GIT_BRANCH == "release-"* ]]; then
  for file in $outDir/*.js; do
    name="${file##*/}"
    suffix="_$GIT_BRANCH.js"
    target="${name/.js/"$suffix"}";
    mv $outDir/$name $outDir/$target
  done
fi

if [ "${ENVIRONMENT}" = "production" ]; then
  S3_BUCKET_NAME="fe-ua-assets-prod"
elif [ "${ENVIRONMENT}" = "staging" ]; then
  S3_BUCKET_NAME="fe-ua-assets"
fi

aws s3 cp \
  $outDir \
  s3://$S3_BUCKET_NAME/ --recursive --acl public-read --profile $AWS_PROFILE