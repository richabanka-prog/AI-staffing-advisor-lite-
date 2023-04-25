<!--ts-->
   * [Description](#description)
   * [Getting Started](#getting-started)
      * [Prerequisites](#prerequisites)
      * [Installing](#installing)
   * [Proctor](#proctor)
   * [Running the tests](#running-the-tests)
   * [Code style](#code-style)
      * [React](#react)
      * [Generic](#generic)
   * [Hot reload](#hot-reload)
   * [Debugging](#debugging)
   * [Profile](#profile)
   * [Running locally without Docker](#running-locally-without-docker)
   * [CI/CD](#cicd)
   * [Deployment](#deployment)
   * [Built With](#built-with)

<!-- Added by: root, at: Fri Nov 26 18:12:25 UTC 2021 -->

<!--te-->

## Description

Short description about the application.

## Getting Started

These instructions will get you a copy of the application up and running on your local machine for development and testing purposes. See deployment for notes on how to deploy the application on a live system.

### Prerequisites

You need to install Docker and Docker Compose.

```
Docker: https://docs.docker.com/get-docker/
Docker Compose: https://docs.docker.com/compose/install/
```

### Installing

We have used `docker-compose.yml` to set up all the dependencies. So, you don't need to install anything on your local machine.

Start the application:

```bash
.util/local_scripts/run.sh fe-unified-analytics
```

This script does following things:
* Build the docker images.
* Start the docker containers in background. It will run the dependencies as well.
* Tail logs from all the containers.

If you exit from this running script by pressing `ctrl+c`, it won't stop the running containers. It will just stop tailing the logs. If you run the script again, it will:
* Skip docker build (assuming you didn't change anything to trigger a new build).
* Find that the docker containers are already running, so it wouldn't do anything.
* Tail logs from all the containers.

This script is idempotent. To shut down all the containers you need to run:

```bash
.util/local_scripts/shutdown.sh fe-unified-analytics
```

We store all the data in `.data` folder. To remove the data and start afresh you can run below script. It will shutdown all the containers and delete `.data` folder. Note that it won't delete the docker images.

```bash
.util/local_scripts/destroy.sh fe-unified-analytics
```

We build the following docker image in development environment.

| Image  | Tag |
|-----------|------|
| fe-unified-analytics/fe-unified-analytics | latest |

The application run on below URLs

| URL  | How to access it |
|-----------|-----------|
| http://localhost:3000 | Open the link |

## Proctor

TBD

## Running the tests

You can run tests locally.

```bash
.util/test_runner/test_runner.sh development fe-unified-analytics
```

We have enforced test coverage in CI. You can find the latest coverage report in the below Google sheet.

https://docs.google.com/spreadsheets/d/1vK3YIJdkM89IfzjRQcutA-14CNvX0ux9XuuDzto0ovM/edit#gid=1584098940

Whenever you create a new pull request, `coveragelimits.py` checks if the coverage ratio has reduced from the current value with some threshold. If that happens, then the CI doesn't let you merge the PR, and you need to add more unit tests. After the PR is merged, we calculate the new coverage ratio using the release branch, and update it in the Google spreadsheet. This process ensures that the coverage ratio keeps increasing with time without any superhuman effort.

## Code style

You can run the code style check locally. This will help you uncover code style issues before pushing code.

```bash
.util/lint/lint.sh development fe-unified-analytics
```

### React

https://www.npmjs.com/package/eslint

https://create-react-app.dev/docs/setting-up-your-editor/#syntax-highlighting

### Generic

We have configured [pre-commit hooks](https://pre-commit.com/) to check for generic linting errors.

We use Gitleaks to detect hardcoded secrets like passwords, api keys, and tokens - https://github.com/zricethezav/gitleaks

## Hot reload

It is enabled by default. You don't need to do anything.

## Debugging

https://www.npmjs.com/package/react-devtools

https://create-react-app.dev/docs/setting-up-your-editor/#debugging-in-the-editor

## Profile

The application itself is not aware of different environments. You can use the URL to find out under which environment it is running.

## Running locally without Docker

```bash
# install nvm (https://github.com/nvm-sh/nvm) - node version manager
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.37.2/install.sh | bash

# install node
nvm install 14.18.0

# install yarn
npm install --global yarn

# run fe-unified-analytics
yarn
yarn start
```

## CI/CD

We have setup CI/CD by following the guide - https://joveojira.atlassian.net/wiki/spaces/JB/pages/2243166251/CI+CD

Jenkins pipeline - https://jenkins.joveo.com/blue/organizations/jenkins/fe-unified-analytics/activity

We build the following docker image in the staging environment.

| Image  | Tag |
|-----------|------|
| fe-unified-analytics/fe-unified-analytics | latest |

We build the following docker image in the production environment.

| Image  | Tag |
|-----------|------|
| fe-unified-analytics/fe-unified-analytics | stable |

`latest` and `stable` are floating tags. They point to the most recent docker image available. In addition to it, we also create docker images with git revision as tag.

## Deployment

We have deployed this application to Kubernetes by following the guide - https://joveojira.atlassian.net/wiki/spaces/RELENG/pages/3487727622/Service+Onboarding

Staging

| | |
|-----------|------|
| Terraform cloud workspace | https://app.terraform.io/app/joveo-stage/workspaces/fe-unified-analytics |
| Kubernetes Resource File | https://github.com/joveo/devops/blob/release/projects/fe/fe-unified-analytics/stage/k8s/fe-unified-analytics.tf |

Production

| | |
|-----------|------|
| Terraform cloud workspace | https://app.terraform.io/app/joveo-prod/workspaces/fe-unified-analytics |
| Kubernetes Resource File | https://github.com/joveo/devops/blob/release/projects/fe/fe-unified-analytics/prod/k8s/fe-unified-analytics.tf |

## Built With

* [Node 14.18.0](https://nodejs.org/en/) - Node.js® is a JavaScript runtime built on Chrome's V8 JavaScript engine.
* [React 17.0.1](https://reactjs.org/) - A JavaScript library for building user interfaces.
* [Yarn 1.22.5](https://yarnpkg.com/) - Yarn is a package manager that doubles down as project manager.

