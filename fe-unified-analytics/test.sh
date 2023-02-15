#!/usr/bin/env bash

set -ex

CI=true yarn test --coverage --coverageReporters="json-summary"

cp coverage/coverage-summary.json /test-coverage/report
