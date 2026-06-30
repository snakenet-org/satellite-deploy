import * as core from '@actions/core';

async function run() {
  try {
    // 1. Get input values from the workflow
    const domain = core.getInput('domain', { required: true });
    const satelliteToken = core.getInput('satellite_token', { required: true });
    const deploymentToken = core.getInput('deployment_token', { required: true });
    const image = core.getInput('image', { required: true });
    const version = core.getInput('version', { required: true });

    core.setSecret(satelliteToken);
    core.setSecret(deploymentToken);

    // Ensure the domain carries a scheme, defaulting to HTTPS
    const apiDomain = domain.replace(/^(https?:\/\/)?/, 'https://');

    console.log(`Starting satellite deployment to [${apiDomain}] for ${image}:${version}...`);

    // 2. Prepare the REST API request
    const apiUrl = `${apiDomain}/api/v1/deploy`;
    const payload = {
      images: [
        { name: image, version: version }
      ]
    };

    // 3. Make the external HTTPS request
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Satellite-Token': satelliteToken,
        'X-Deployment-Token': deploymentToken
      },
      body: JSON.stringify(payload)
    });

    // 4. Handle the API response
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API responded with status ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    console.log('API Response received successfully:', JSON.stringify(data));

    // 5. Set the output variables
    core.setOutput('status', 'success');
    core.setOutput('deployment_id', data.deployment_id ?? '');
    core.setOutput('run_id', data.run_id ?? '');
    console.log(`Deployment to [${apiDomain}] completed successfully (run_id: ${data.run_id})!`);

  } catch (error) {
    // Fail the GitHub Action step if anything goes wrong
    core.setFailed(`Deployment failed: ${error.message}`);
  }
}

run();
