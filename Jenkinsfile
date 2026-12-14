pipeline {
    agent any

    tools {
        nodejs 'NodeJS-20'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Type Check & Static Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Unit & Integration Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Production Build & Bundle Budget') {
            steps {
                sh 'npm run build'
                sh 'npm run check:bundle'
            }
        }
    }

    post {
        always {
            cleanWs()
        }
    }
}
