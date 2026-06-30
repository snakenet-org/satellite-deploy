# Satellite Deploy Action

<!-- Badges -->
[![License: MIT](https://img.shields.io/github/license/snakenet-org/satellite-deploy)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-20-339933?logo=node.js&logoColor=white)](action.yml)
[![Maintenance](https://img.shields.io/badge/maintained-yes-brightgreen)](https://github.com/snakenet-org/satellite-deploy)

A custom, high-performance JavaScript GitHub Action to auto-deploy images via the snakeNet Satellite servers' secure REST API. Compatible with Linux, macOS, and Windows runners.

## 🚀 Features

- **Blazing Fast**: Built with Node.js 20, executing in seconds without Docker overhead.
- **Secure**: Authenticates with two independent header tokens (`X-Satellite-Token` and `X-Deployment-Token`).
- **Automated**: Fully automated deployments for small to medium projects.

---

## 🛠️ Configuration

### Inputs

| Input | Description | Required | Default |
| :--- | :--- | :---: | :--- |
| `domain` | The base domain of your Satellite REST API (e.g. `yoursatelliteserver.com`). Defaults to HTTPS if no scheme is given. | **Yes** | N/A |
| `satellite_token` | Shared service secret, sent as `X-Satellite-Token`. | **Yes** | N/A |
| `deployment_token` | Token identifying the Git-Ops task to deploy, sent as `X-Deployment-Token`. | **Yes** | N/A |
| `image` | The image name as declared in the Git-Ops task's compose config (e.g. `nginx`). | **Yes** | N/A |
| `version` | Target image version/tag to deploy (e.g. `latest`). | **Yes** | N/A |

### Outputs

| Output | Description | Example |
| :--- | :--- | :--- |
| `status` | The final execution status of the API deployment request. | `'success'` |
| `deployment_id` | The Git-Ops task ID the deployment was triggered for. | `'a1b2c3'` |
| `run_id` | The ID of this deployment run, for tracing logs or rollback. | `'4f1a9c'` |

---

## 💻 Usage Example

Add the following step to your `.github/workflows/deploy.yml` workflow file. Make sure to save your sensitive keys in your GitHub Repository Secrets.

```yaml
name: Continuous Deployment

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Execute Satellite Deployment
        id: satellite_deploy
        uses: snakenet-org/satellite-deploy@v1
        with:
          domain: 'yoursatelliteserver.com'
          satellite_token: ${{ secrets.SATELLITE_AUTH_TOKEN }}
          deployment_token: ${{ secrets.DEPLOYMENT_AUTH_TOKEN }}
          image: 'nginx'
          version: 'latest'

      - name: Print Deployment Status
        run: echo "Deployment ended with status ${{ steps.satellite_deploy.outputs.status }} (run ${{ steps.satellite_deploy.outputs.run_id }})"
```

> ℹ️ `image` must match a service image **name** already declared in the Git-Ops task's compose
> config on the Satellite server — the deployment posts the version to apply, not a new image
> definition. Unknown image names are rejected by the API.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Created with ❤️ by snakenet.org and Claude.ai
