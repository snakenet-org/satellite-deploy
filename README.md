# Satellite Deploy Action

<!-- Badges -->
[![Marketplace](https://shields.io)](https://github.com)
[![GitHub License](https://shields.io)](LICENSE)
[![Maintenance](https://shields.io)](https://github.com)

A custom, high-performance JavaScript GitHub Action to auto-deploy images via the snakenet satellite servers secure REST API. Compatible with Linux, macOS, and Windows runners.

## 🚀 Features

- **Blazing Fast**: Built with Node.js 20, executing in seconds without Docker overhead.
- **Secure**: Supports custom header token authentication (`X-Satellite-Token` and `X-Deployment-Token`).
- **Automated**: Fully automated deployments for small to medium projects

---

## 🛠️ Configuration

### Inputs

| Input | Description | Required | Default |
| :--- | :--- | :---: | :--- |
| `api_domain` | The base domain of your external REST API. | **Yes** | N/A |
| `satellite_token` | Secure authentication token mapped to `X-Satellite-Token`. | **Yes** | N/A |
| `deployment_token` | Secure authentication token mapped to `X-Deployment-Token`. | **Yes** | N/A |
| `image` | The full image name (e.g., `nginx/apline`). | **Yes** | N/A |
| `version` | Target image version (e.g., `latest`). | **Yes** | N/A |

### Outputs

| Output | Description | Example |
| :--- | :--- | :--- |
| `status` | The final execution status of the API deployment request. | `'success'` |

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
          api_domain: '://yoursatelliteserver.com'
          satellite_token: \${{ secrets.SATELLITE_AUTH_TOKEN }}
          deployment_token: \${{ secrets.DEPLOYMENT_AUTH_TOKEN }}
          image: 'nginx/alpine'
          version: 'latest'

      - name: Print Deployment Status
        run: echo "Deployment ended with status:\${{ steps.satellite_deploy.outputs.status }}"
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
