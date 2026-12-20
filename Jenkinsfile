pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
    }

    triggers {
        pollSCM('H/2 * * * *')
    }

    environment {
        IMAGE = 'abdullahdanish12345/cloud-frontend'
        CONTAINER = 'cloud-frontend-jenkins'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    credentialsId: 'github-credentials',
                    url: 'https://github.com/abdullahdanish016/cloud-frontend.git'
            }
        }

        stage('Automated Tests') {
            steps {
                sh '''
                    mkdir -p test-results
                    docker run --rm \
                      --user "$(id -u):$(id -g)" \
                      -e HOME=/tmp \
                      -v "$WORKSPACE:/app" \
                      -w /app node:22-alpine \
                      sh -c "npm ci && npm test"
                '''
            }
            post {
                always {
                    junit 'test-results/junit.xml'
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    docker build -t "$IMAGE:$BUILD_NUMBER" .
                    docker tag "$IMAGE:$BUILD_NUMBER" "$IMAGE:latest"
                '''
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_TOKEN'
                )]) {
                    sh '''
                        set +x
                        export DOCKER_CONFIG="$(mktemp -d)"
                        trap 'rm -rf "$DOCKER_CONFIG"' EXIT
                        printf '%s' "$DOCKER_TOKEN" | docker login \
                          -u "$DOCKER_USER" --password-stdin
                        docker push "$IMAGE:$BUILD_NUMBER"
                        docker push "$IMAGE:latest"
                    '''
                }
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    docker rm -f "$CONTAINER" || true
                    docker run -d \
                      --name "$CONTAINER" \
                      --restart unless-stopped \
                      -p 8085:80 \
                      "$IMAGE:$BUILD_NUMBER"
                    docker ps
                    curl --retry 5 --retry-connrefused \
                      --retry-delay 2 -fsS http://localhost:8085
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check console output.'
        }
    }
}
