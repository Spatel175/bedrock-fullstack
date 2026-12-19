# Bedrock Fullstack App - AWS Amplify Deployment

A full-stack application deployed on AWS Amplify with React frontend and Lambda backend, integrated with Amazon Bedrock.

## Architecture

- **Frontend**: React (hosted on Amplify Hosting)
- **Backend**: AWS Lambda (Node.js 18.x)
- **API**: Amazon API Gateway
- **AI Service**: AWS Bedrock (Claude v2)

## Project Structure

```
bedrock-fullstack/
├── amplify/
│   └── backend/
│       ├── function/
│       │   └── bedrockApi/      # Lambda function
│       │       ├── index.js
│       │       └── package.json
│       └── api/
│           └── bedrockApi/      # API configuration
├── client/                       # React frontend
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── public/
├── amplify.yml                   # Amplify build config
└── package.json
```

## Deployment

### Prerequisites

1. AWS Account with Bedrock access enabled
2. AWS Amplify CLI installed: `npm i -g @aws-amplify/cli`
3. GitHub repository connected to Amplify

### Setup

1. **Initialize Amplify** (if not already done):
```bash
amplify init
```

2. **Add API and Lambda**:
```bash
amplify add api
amplify add function
```

3. **Deploy**:
```bash
amplify push
```

### Environment Variables

Set these in Amplify Console:

**Frontend (React)**:
- `REACT_APP_API_URL`: Your API Gateway endpoint

**Backend (Lambda)**:
- `AWS_REGION`: us-east-1 (auto-configured)

### IAM Permissions

Ensure your Lambda function has these permissions:
- `bedrock:InvokeModel` - To call Bedrock models

## API Endpoint

**POST** `/prod/generate`

Request:
```json
{
  "prompt": "Your text here"
}
```

Response:
```json
{
  "success": true,
  "response": "Generated text from Bedrock"
}
```

## Local Development

1. Install dependencies:
```bash
npm run install-all
```

2. Start frontend:
```bash
npm run client
```

3. Test Lambda locally (optional):
```bash
cd amplify/backend/function/bedrockApi
npm install
node -e "const handler = require('./index'); handler.handler({body: JSON.stringify({prompt: 'Hello'})})"
```

## Cost Optimization

This setup uses:
- **Lambda**: Pay per request (generous free tier)
- **API Gateway**: Pay per request
- **Bedrock**: Pay per token used
- **Amplify Hosting**: Free tier available

Estimated monthly cost for light usage: **< $5**

## Monitoring

- CloudWatch Logs for Lambda execution
- Amplify Console for deployment logs
- X-Ray for tracing (optional)

## Troubleshooting

### Build Fails
- Check Amplify build logs
- Verify all dependencies are in package.json

### API Not Working
- Check API Gateway is deployed
- Verify CORS settings
- Check Lambda CloudWatch logs

### Bedrock Access Denied
- Ensure Bedrock model access is enabled in your AWS account
- Check IAM permissions for Lambda function

## License

MIT