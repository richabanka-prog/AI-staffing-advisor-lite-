pipeline {
 agent none
 options {
  timeout(time: 24, unit: 'HOURS')
 }
 environment {
  SLACK_TOKEN_FOR_BUILD_UPDATE = credentials('SLACK_TOKEN_FOR_BUILD_UPDATE')
  COVERAGE_LIMITS_SPREADSHEET_SECRET = credentials('COVERAGE_LIMITS_SPREADSHEET_SECRET')
  KUBE_API_STAGING_SECRET = credentials('KUBE_API_STAGING_SECRET')
  KUBE_API_PRODUCTION_SECRET = credentials('KUBE_API_PRODUCTION_SECRET')
  SENTRY_AUTH_TOKEN = credentials('SENTRY_AUTH_TOKEN')
 }
 stages {
  stage('1. set environment') {
   agent { node { label 'master && !master-slave' } }
   steps {
    script {
     env.GIT_REVISION = sh(script: "git log -n 1 --pretty=format:'%H'", returnStdout: true)
     env.GIT_BRANCH = sh(script: "git rev-parse --abbrev-ref HEAD", returnStdout: true)
    }
   }
  }
  stage(' ') {
   when {
    anyOf {
     branch 'jira/*';
     branch 'staging';
     branch 'release';
    }
   }
   parallel {
    stage('2. run lint') {
     agent { node { label 'master && !master-slave' } }
     steps {
      sh '.util/lint/lint.sh ci all'
     }
    }
    stage('3. run tests') {
     agent { node { label 'master && !master-slave' } }
     steps {
      sh '.util/test_runner/test_runner.sh ci all'
     }
    }
   }
  }
  stage('staging') {
   when {
    anyOf {
     branch 'staging';
     branch 'staging-*';
    }
   }
   parallel {
    stage('4. build, tag, and push docker applications to staging') {
     agent { node { label 'master && !master-slave' } }
     steps {
      sh '.util/build_scripts/build_tag_push_docker.sh staging all all'
     }
    }
    stage('5. build, tag, push, and update lambda applications to staging') {
     agent { node { label 'master && !master-slave' } }
     steps {
      sh '.util/build_scripts/build_tag_push_update_lambda.sh staging all'
     }
    }
    stage('6. build, tag, and publish libraries to staging') {
     agent { node { label 'master && !master-slave' } }
     steps {
      withCredentials([
       usernamePassword(credentialsId: 'github_relengjoveo', passwordVariable: 'GITHUB_PASSWORD', usernameVariable: 'GITHUB_USERNAME')
      ]){
       sh '.util/build_scripts/build_tag_publish_library.sh staging all'
      }
     }
    }
   }
  }
  stage('7. run regression suite in staging') {
   agent { node { label 'master && !master-slave' } }
   when {
    anyOf {
     branch 'staging';
    }
   }
   steps {
    withCredentials([
     usernamePassword(credentialsId: 'jenkins_devs', passwordVariable: 'JENKINS_PASSWORD', usernameVariable: 'JENKINS_USERNAME'),
     usernamePassword(credentialsId: 'jira_relengjoveo', passwordVariable: 'JIRA_PASSWORD', usernameVariable: 'JIRA_USERNAME'),
     usernamePassword(credentialsId: 'github_relengjoveo', passwordVariable: 'GITHUB_PASSWORD', usernameVariable: 'GITHUB_USERNAME')
    ]){
     sh '.util/regression_runner/regression_runner.sh staging all'
    }
   }
  }
  stage('8. proceed with production build') {
   agent none
   when {
    anyOf {
     branch 'release';
    }
   }
   steps {
    timeout(time: 1, unit: 'HOURS') {
     input message: 'Approve?'
    }
   }
  }
  stage('production') {
   when {
    anyOf {
     branch 'release';
     branch 'release-*';
    }
   }
   parallel {
    stage('9. build, tag, and push docker applications to production') {
     agent { node { label 'master && !master-slave' } }
     steps {
      sh '.util/build_scripts/build_tag_push_docker.sh production all all'
     }
    }
    stage('10. build, tag, push, and update lambda applications to production') {
     agent { node { label 'master && !master-slave' } }
     steps {
      sh '.util/build_scripts/build_tag_push_update_lambda.sh production all'
     }
    }
    stage('11. build, tag, and publish libraries to production') {
     agent { node { label 'master && !master-slave' } }
     steps {
      withCredentials([
       usernamePassword(credentialsId: 'github_relengjoveo', passwordVariable: 'GITHUB_PASSWORD', usernameVariable: 'GITHUB_USERNAME')
      ]){
       sh '.util/build_scripts/build_tag_publish_library.sh production all'
      }
     }
    }
   }
  }
  stage('12. upload release to sentry in production') {
   agent { node { label 'master && !master-slave' } }
   when {
    anyOf {
     branch 'release';
    }
   }
   steps {
    sh '.util/build_scripts/upload_sentry_release.sh production'
   }
  }
  stage('16. run regression suite in production') {
   agent { node { label 'master && !master-slave' } }
   when {
    anyOf {
     branch 'release';
    }
   }
   steps {
    withCredentials([
     usernamePassword(credentialsId: 'jenkins_devs', passwordVariable: 'JENKINS_PASSWORD', usernameVariable: 'JENKINS_USERNAME'),
     usernamePassword(credentialsId: 'jira_relengjoveo', passwordVariable: 'JIRA_PASSWORD', usernameVariable: 'JIRA_USERNAME'),
     usernamePassword(credentialsId: 'github_relengjoveo', passwordVariable: 'GITHUB_PASSWORD', usernameVariable: 'GITHUB_USERNAME')
    ]){
     sh '.util/regression_runner/regression_runner.sh production all'
    }
   }
  }
 }
 post {
  success {
   node('master && !master-slave') {
    sh ".util/build_scripts/send_slack_build_notification.sh -s \"Success\" -u \"${env.BUILD_URL}\" -j \"${currentBuild.fullDisplayName}\" -d \"${currentBuild.duration}\" -r \"${currentBuild.durationString.replace(' and counting', '')}\""
   }
  }
  unsuccessful {
   node('master && !master-slave') {
    sh ".util/build_scripts/send_slack_build_notification.sh -s \"Failure\" -u \"${env.BUILD_URL}\" -j \"${currentBuild.fullDisplayName}\" -d \"${currentBuild.duration}\" -r \"${currentBuild.durationString.replace(' and counting', '')}\""
   }
  }
 }
}
