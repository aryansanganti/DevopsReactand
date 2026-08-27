pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Start React App') {
            steps {
                sh '''
                    nohup npm start > react.log 2>&1 &
                    sleep 15
                '''
            }
        }

        stage('Run Selenium Test') {
            steps {
                sh 'node tests/test.js'
            }
        }
    }
}