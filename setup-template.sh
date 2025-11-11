#!/bin/bash

# Template Setup Script
# Run this after cloning the template to customize it for your project

echo "🚀 Next.js Template Setup"
echo "========================="
echo ""

# Get project details
read -p "Enter your project name (e.g., my-awesome-app): " PROJECT_NAME
read -p "Enter your project description: " PROJECT_DESC
read -p "Enter your repository URL (optional): " REPO_URL
read -p "Enter your API base URL (e.g., https://api.example.com): " API_URL

echo ""
echo "📝 Updating project configuration..."

# Update package.json name
if [[ "$OSTYPE" == "darwin"* ]]; then
  # macOS
  sed -i '' "s/\"name\": \"nextjs-pro-template\"/\"name\": \"$PROJECT_NAME\"/" package.json
else
  # Linux
  sed -i "s/\"name\": \"nextjs-pro-template\"/\"name\": \"$PROJECT_NAME\"/" package.json
fi

# Update API base URL if provided
if [ ! -z "$API_URL" ]; then
  if [[ "$OSTYPE" == "darwin"* ]]; then
    sed -i '' "s|const API_BASE_URL = 'https://jsonplaceholder.typicode.com'|const API_BASE_URL = '$API_URL'|" src/lib/api.ts
  else
    sed -i "s|const API_BASE_URL = 'https://jsonplaceholder.typicode.com'|const API_BASE_URL = '$API_URL'|" src/lib/api.ts
  fi
fi

echo "✅ Configuration updated!"
echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Review and customize README.md"
echo "2. Update .env.local with your environment variables"
echo "3. Remove example features if not needed (Posts, etc.)"
echo "4. Run 'npm run dev' to start development"
echo ""
echo "Happy coding! 🎉"
