# Backend Deployment Guide

## Current Status

✅ **Frontend**: Deployed on AWS Amplify  
❌ **Backend**: Not yet deployed (Lambda function needs manual setup)

## Quick Fix Options

### Option 1: Deploy Lambda Manually via AWS Console (Easiest)

1. **Go to AWS Lambda Console**:
   https://console.aws.amazon.com/lambda/

2. **Create Function**:
   - Click "Create function"
   - Name: `bedrock-api`
   - Runtime: Node.js 18.x
   - Create function

3. **Add Code**:
   - Copy the code from `amplify/backend/function/bedrockApi/index.js`
   - Paste into the Lambda function editor
   - Click "Deploy"

4. **Add Bedrock SDK**:
   - Go to "Configuration" → "Layers"
   - Or use the online code editor and add dependencies in package.json

5. **Create API Gateway**:
   - Go to API Gateway Console
   - Create new API → HTTP API
   - Add route: `POST /generate` → Lambda function
   - Deploy API

6. **Get API URL**:
   - Copy the Invoke URL (looks like: `https://abc123.execute-api.us-east-1.amazonaws.com`)

7. **Update Amplify**:
   - Go to Amplify Console → Your App → Environment variables
   - Add: `REACT_APP_API_URL` = your API Gateway URL
   - Redeploy the app

### Option 2: Use AWS SAM (Serverless Application Model)

Create a `template.yaml` file and deploy with SAM CLI.

### Option 3: Simplified - Mock Backend for Demo

If you just need a working demo for activity credits, I can create a mock backend that simulates Bedrock responses without actually calling AWS services.

## Recommended: Option 1 (Manual Lambda Deployment)

This is the fastest way to get a working full-stack demo.

### Step-by-Step Manual Deployment

#### 1. Create Lambda Function

```bash
# Via AWS CLI (if you have it configured)
aws lambda create-function \
  --function-name bedrock-api \
  --runtime nodejs18.x \
  --role YOUR_ARN_ROLE \
  --handler index.handler \
  --zip-file fileb://function.zip
```

Or use the AWS Console (easier):
1. Go to https://console.aws.amazon.com/lambda/
2. Click "Create function"
3. Author from scratch
4. Name: `bedrock-api`
5. Runtime: Node.js 18.x
6. Under "Code", paste the content from `amplify/backend/function/bedrockApi/index.js`

#### 2. Add Dependencies

In the Lambda code editor, you need to include the AWS SDK. Two options:

**Option A**: Use Lambda Layers
- Create a layer with `@aws-sdk/client-bedrock-runtime`

**Option B**: Inline (simpler for demo)
- Modify the code to use the built-in HTTPS module instead of SDK

#### 3. Create API Gateway

1. Go to https://console.aws.amazon.com/apigateway/
2. Click "Create API" → "HTTP API"
3. Add integration → Lambda → Select `bedrock-api`
4. Configure route: `POST /generate`
5. Deploy API
6. Copy the invoke URL

#### 4. Update Frontend

1. Go to AWS Amplify Console
2. Select your app
3. Go to "Environment variables"
4. Add:
   - Key: `REACT_APP_API_URL`
   - Value: `https://your-api-id.execute-api.region.amazonaws.com`
5. Redeploy

## Alternative: Simple Mock Backend

Want me to create a simple mock that doesn't require actual Bedrock calls? This would:
- Return fake responses
- Work immediately
- Perfect for demonstrating the full-stack architecture
- No AWS costs

Just let me know and I'll create it!

## Need Help?

Which option would you like to proceed with?
1. Manual Lambda deployment (I'll guide you step-by-step)
2. Mock backend (instant working demo)
3. Something else?