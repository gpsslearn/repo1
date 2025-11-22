# 2-minute demo script (copy into your notes)

0:00 - 0:10 — Intro
- "This repository shows a full CI/CD pipeline: Terraform provisions infra (VPC, ECR, EKS), GitHub Actions builds & scans images with Trivy, pushes to ECR and deploys to EKS. Monitoring uses kube-prometheus-stack."

0:10 - 0:40 — Show GitHub Actions
- Open Actions → show a successful run
- Point to Trivy step and explain it fails on HIGH/CRITICAL by config

0:40 - 1:00 — Show ECR & image
- Open ECR repo and show image tags
- Mention ECR scan-on-push

1:00 - 1:30 — Show Kubernetes & app
- `kubectl get pods` → show pods ready
- Open LoadBalancer IP in browser → show JSON response from `/`

1:30 - 2:00 — Monitoring
- Open Grafana -> Dashboard -> show pod CPU/Memory
- Explain alerting and Prometheus retention

Closing: mention improvements (OIDC, secrets manager, canary deployments, IaC scanning)
