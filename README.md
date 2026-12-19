# Bedrock Fullstack App

A barebone fullstack application for Amazon Bedrock activity credit tasks.

## Architecture

- **Frontend**: React (Create React App)
- **Backend**: Node.js + Express
- **AI Service**: AWS Bedrock (Claude)

## Project Structure

```
bedrock-fullstack/
├── server/              # Backend API
│   └── index.js        # Express server with Bedrock integration
├── client/             # Frontend React app
│   ├── public/
│   └── src/
│       ├── App.js      # Main React component
│       ├── App.css     # Styles
│       └── index.js    # Entry point
├── package.json        # Root dependencies
└── README.md
```

## Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- AWS Account with Bedrock access
- AWS credentials configured

### Installation

1. Install root dependencies:
```bash
npm install
```

2. Install client dependencies:
```bash
cd client && npm install
```

Or install both at once:
```bash
npm run install-all
```

### Configuration

Set up your AWS credentials:

```bash
export AWS_ACCESS_KEY_ID=your_access_key
export AWS_SECRET_ACCESS_KEY=your_secret_key
export AWS_REGION=us-east-1
```

Or use AWS CLI:
```bash
aws configure
```

## Running the App

### Start Backend Server

```bash
npm start
```

Server runs on `http://localhost:3001`

### Start Frontend (in another terminal)

```bash
npm run client
```

Frontend runs on `http://localhost:3000`

## API Endpoints

### GET `/api/health`
Health check endpoint

### POST `/api/generate`
Generate text using Bedrock

**Request:**
```json
{
  "prompt": "Your text here"
}
```

**Response:**
```json
{
  "success": true,
  "response": "Generated text from Bedrock"
}
```

## Features

- ✅ React frontend with form input
- ✅ Express backend with CORS
- ✅ AWS Bedrock integration (Claude v2)
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design

## Next Steps

- Add authentication
- Implement conversation history
- Add streaming responses
- Deploy to AWS (Amplify + Lambda/EC2)
- Add more Bedrock models
- Implement caching

## License

MIT# bedrock-fullstack
