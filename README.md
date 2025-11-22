# DevOps Advanced Project — EKS CI/CD + Monitoring + Security

## What this repo contains
- Node.js sample app (app/)
- Terraform infra (terraform/) to create VPC, ECR, EKS
- Kubernetes manifests (k8s/)
- Helm values for kube-prometheus-stack (helm/)
- GitHub Actions CI pipeline (.github/workflows/ci-cd.yaml)

## Quick flow
1. Terraform: `cd terraform && terraform init && terraform apply`
2. Add required values to GitHub Secrets (see below) or configure GitHub OIDC
3. Push code to `main` → GitHub Actions will build, Trivy-scan, push to ECR, and update deployment.
4. Install monitoring: `helm install monitoring prometheus-community/kube-prometheus-stack -f helm/prometheus-values.yaml -n monitoring --create-namespace`
5. Apply `k8s/grafana-dashboard-configmap.yaml` to provision dashboards.

## GitHub Secrets required
- `AWS_ACCOUNT_ID` — your AWS account id
- `AWS_REGION` — e.g. us-east-1
- `AWS_ROLE_TO_ASSUME` (optional) — role ARN for GitHub OIDC
- `KUBECONFIG` (if not using OIDC) — base64-encoded kubeconfig content

## Run locally (minikube/test)
You can test the app locally with Docker and Minikube if you don't want to provision AWS immediately.

## Tear down
Remember to run `terraform destroy` to avoid AWS charges.
