const core = require('@actions/core');

async function run() {
  try {
    // 1. Get input values from the workflow
    const environment = core.getInput('environment');
    const apiDomain = core.getInput('api_domain').replace(/^(https?:\/\/)?/, 'https://'); // Ensure HTTPS
    const satelliteToken = core.getInput('satellite_token');
    const deploymentToken = core.getInput('deployment_token');

    console.log(`Starting satellite deployment to [${environment}] via ${apiDomain}...`);

    // 2. Prepare the REST API request
    const apiUrl = `${apiDomain}/api/v1/deploy`;
    const payload = {
      environment: environment,
      deployed_at: new Date().toISOString()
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

    // 5. Set the output variable
    core.setOutput('status', 'success');
    console.log(`Deployment to ${environment} completed successfully!`);
    
  } catch (error) {
    // Fail the GitHub Action step if anything goes wrong
    core.setFailed(`Deployment failed: ${error.message}`);
  }
}

run();

