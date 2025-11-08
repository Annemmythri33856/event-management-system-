# Event Management System — Kubernetes + Helm deployment

This repo contains Dockerfiles for frontend & backend and a Helm chart to deploy the Event Management System on Kubernetes with Ingress, HPA, liveness/readiness probes and autoscaling.

## Quick start

1. Build & push images (we recommend using GitHub Actions or build locally and push to your registry).
2. Install nginx-ingress controller on your cluster and (optionally) cert-manager for TLS.
3. Install the chart:
   ```bash
   helm upgrade --install event ./helm-chart -n event --create-namespace
   ```

## Helm values
Edit `helm-chart/values.yaml` to set image repositories and tags before install.

## GitHub
Repo example: `https://github.com/poojithasanipalli/event-management-system`
