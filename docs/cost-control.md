# AWS Cost Control Plan

This project will use AWS resources carefully.

## Cost Rules

- Do not create AWS resources without knowing how to delete them.
- Take screenshots immediately after successful setup.
- Destroy unused resources after practice.
- Check AWS Billing regularly.
- Avoid leaving EC2, RDS, NAT Gateway, Load Balancer, or EKS running unnecessarily.

## Resources to Watch

- EC2 instances
- RDS databases
- NAT Gateways
- Load Balancers
- EBS volumes
- Elastic IPs
- CloudWatch logs
- S3 buckets
- CodePipeline/CodeBuild usage

## Cleanup Checklist

- Terminate EC2 instances
- Delete RDS databases
- Delete S3 buckets if no longer needed
- Delete Load Balancers
- Delete NAT Gateways
- Release Elastic IPs
- Delete unused EBS volumes
- Delete CloudWatch log groups if needed
- Run terraform destroy where applicable
