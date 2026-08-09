import { PresetExample } from './types';

export const PRESET_EXAMPLES: PresetExample[] = [
  {
    id: 'k8s-crashloop',
    domain: 'kubernetes',
    title: 'CrashLoopBackOff in Pod',
    subtitle: 'Container fails shortly after launching',
    incident: `Error: Pod/api-service-7d4b998f9-x2k4l status is CrashLoopBackOff.
State: Waiting (Reason: CrashLoopBackOff)
Last State: Terminated (Reason: Error, Exit Code: 1)
Ready: False, Restart Count: 14
Logs preview:
  [INFO] Starting API server on port 8080...
  [FATAL] Database connection failed: connection refused to postgres-db.production.svc.cluster.local:5432
  [FATAL] Exiting application with code 1`,
    context: 'Kubernetes v1.29. Cluster on EKS. Recent deployment updated secrets and configmap. DB service exists in production namespace.',
  },
  {
    id: 'terraform-ami-not-found',
    domain: 'terraform',
    title: 'InvalidAMIID.NotFound',
    subtitle: 'Terraform apply fails on AWS EC2 launch',
    incident: `Error: Error launching source instance
│   with aws_instance.web_app,
│   on main.tf line 42, in resource "aws_instance" "web_app":
│   42: resource "aws_instance" "web_app" {
│ 
│ InvalidAMIID.NotFound: The image id '[ami-0123456789abcdef0]' does not exist
│ 	status code: 400, request id: a1b2c3d4-e5f6-7890-abcd-1234567890ab`,
    context: 'Terraform v1.7.5. AWS Region switched from us-east-1 to us-west-2 in provider block. AMI ID was hardcoded in terraform.tfvars.',
  },
  {
    id: 'docker-exit-immediately',
    domain: 'docker',
    title: 'Container Exits Instantly',
    subtitle: 'Container exits with code 0 or 1 right after docker run',
    incident: `docker run -d --name worker-app -p 3000:3000 myapp/worker:v2
# Output: 5f8b9e1c2d3a4b5c6d7e8f9a
# Running docker ps shows no container running.
# Running docker ps -a shows:
# CONTAINER ID   IMAGE             COMMAND                  CREATED         STATUS                     PORTS     NAMES
# 5f8b9e1c2d3a   myapp/worker:v2   "python worker.py --bg"  10 seconds ago  Exited (0) 9 seconds ago             worker-app
# Docker logs worker-app:
# Worker background daemon started in background thread. Process main thread exiting...`,
    context: 'Docker Desktop v24.0. Running Python script in container. Dockerfile ENTRYPOINT is ["python", "worker.py", "--bg"].',
  },
  {
    id: 'aws-ec2-ssh-unreachable',
    domain: 'aws',
    title: 'EC2 Instance SSH Unreachable',
    subtitle: 'Connection timed out on port 22',
    incident: `ssh -i ~/.ssh/my-key.pem ubuntu@ec2-54-210-12-34.compute-1.amazonaws.com
ssh: connect to host ec2-54-210-12-34.compute-1.amazonaws.com port 22: Connection timed out

Additional Info:
- ping ec2-54-210-12-34.compute-1.amazonaws.com returns Request Timeout.
- Instance state in AWS Console shows: running (Instance status checks: 2/2 checks passed).`,
    context: 'AWS VPC in us-east-1. Instance launched in a custom subnet. Associated with security group sg-0987654321fedcba. Internet Gateway attached to VPC.',
  },
  {
    id: 'linux-disk-full',
    domain: 'linux',
    title: 'Disk Usage 100% (No Space Left)',
    subtitle: 'Services failing due to full filesystem',
    incident: `bash: cannot create temp file for here-document: No space left on device
[CRITICAL] Nginx failed to write access log: write error /var/log/nginx/access.log
$ df -h
Filesystem      Size  Used Avail Use% Mounted on
/dev/root        40G   40G     0 100% /
tmpfs           3.9G     0  3.9G   0% /dev/shm
/dev/sda15      124M   11M  114M   9% /boot/efi`,
    context: 'Ubuntu 22.04 LTS server. Running Web application + MySQL + Docker. Disk filled up suddenly over the last 6 hours.',
  },
  {
    id: 'cicd-jenkins-docker-fail',
    domain: 'cicd',
    title: 'CI/CD Build Failure on Docker Step',
    subtitle: 'Jenkins / GitHub Actions pipeline failed during image build',
    incident: `[Pipeline] sh (Docker Build)
+ docker build -t myorg/backend-service:build-104 .
#1 [internal] load build definition from Dockerfile
#1 transfering dockerfile: 520B done
#2 [internal] load .dockerignore
#3 [1/5] FROM docker.io/library/node:18-alpine
#4 [2/5] WORKDIR /app
#5 [3/5] COPY package*.json ./
#6 [4/5] RUN npm ci
#6 14.82 npm ERR! code EUSAGE
#6 14.82 npm ERR! The npm ci command can only install with an existing package-lock.json or npm-shrinkwrap.json with lockfileVersion >= 1.
#6 14.82 npm ERR! Make sure package-lock.json exists and is committed.
ERROR: Job failed: command terminated with exit code 1`,
    context: 'Jenkins Pipeline executing git checkout and Docker build. Node.js project repository. Developer recently updated package.json locally.',
  },
];
