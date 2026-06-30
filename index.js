const core = require('@actions/core');

async function run() {
  try {
    // 1. Get input values from the workflow
    const apiDomain = core.getInput('domain').replace(/^(https?:\/\/)?/, 'https://'); // Ensure HTTPS
    const satelliteToken = core.getInput('satellite_token');
    const deploymentToken = core.getInput('deployment_token');
    const image = core.getInput('image');
    const version = core.getInput('version');

    console.log(`Starting satellite deployment to [${apiDomain}] for ${image}:${tag}...`);

    // 2. Prepare the REST API request
    const apiUrl = `${apiDomain}/api/v1/deploy`;
    const payload = {
      images: [
        {image: image, version: version}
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

    // 5. Set the output variable
    core.setOutput('status', 'success');
    console.log(`Deployment to ${environment} completed successfully!`);
    
  } catch (error) {
    // Fail the GitHub Action step if anything goes wrong
    core.setFailed(`Deployment failed: ${error.message}`);
  }
}

run();

