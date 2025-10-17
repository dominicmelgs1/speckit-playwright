pipeline {
  agent { docker { image 'mcr.microsoft/playwright:stable' } }
  environment { CI = '1' }
  stages {
    stage('Install') { steps { sh 'npm ci || npm i' } }
    stage('Lint') { steps { sh 'npm run lint' } }
    stage('Typecheck') { steps { sh 'npm run typecheck' } }
    stage('Test - Chromium') { steps { sh 'npx playwright test --project=chromium' } }
    stage('Test - Firefox') { steps { sh 'npx playwright test --project=firefox' } }
    stage('Test - WebKit') { steps { sh 'npx playwright test --project=webkit' } }
    stage('Archive Reports') {
      steps {
        archiveArtifacts artifacts: 'reports/**/*', allowEmptyArchive: true
        archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true
        archiveArtifacts artifacts: 'allure-results/**/*', allowEmptyArchive: true
      }
    }
  }
}
