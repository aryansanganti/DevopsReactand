pipeline {
    agent any

    environment {
        PATH = "/opt/homebrew/bin:${env.PATH}"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '''
                    node -v
                    npm -v
                    npm install
                '''
            }
        }

        stage('Start React App') {
            steps {
                sh '''
                    npm start > react.log 2>&1 &
                    sleep 10
                '''
            }
        }

        stage('Run Selenium Test') {
            steps {
                sh '''
                    echo "Running Selenium tests..."
                    python3 selenium_test.py
                '''
            }
        }
    }

    post {
        always {
            sh '''
                pkill -f "react-scripts" || true
            '''
        }
    }
}