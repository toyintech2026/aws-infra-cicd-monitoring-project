# Project Architecture

## Planned Architecture

User -> Browser -> AWS EC2 -> Dockerized Web App

Later phases will include:

User -> Browser -> Load Balancer -> EC2 -> Docker App -> RDS MySQL

## AWS Services

- EC2 will host the application.
- S3 may store build artifacts or static files.
- RDS will provide the database.
- IAM will control permissions.
- VPC will provide networking.
- CloudWatch will monitor logs and metrics.
- CloudTrail will track AWS account activity.
- CodePipeline, CodeBuild, and CodeDeploy will automate deployments.

## DevOps Flow

Developer pushes code to GitHub.
Pipeline detects the change.
CodeBuild builds the application.
CodeDeploy deploys the application.
CloudWatch monitors the system.
Documentation explains the process.
