# Matrix Terminal - n8n ChatBot Interface

A Matrix movie-inspired terminal interface for your n8n chatbot with falling green characters, glowing blue terminal effects, and authentic terminal styling. Securely deployable to Vercel with zero configuration.

## ✨ Features

- **Matrix Visual Effects**: Animated falling green characters background with authentic Matrix movie styling
- **Blue Terminal Interface**: Retro terminal design with blue glowing text effects
- **n8n Integration**: Secure webhook integration with your n8n chatbot workflows
- **Vercel Ready**: One-click deployment with secure environment variables
- **Local Development**: Python proxy server for CORS-free development
- **Typewriter Effects**: Bot responses appear with realistic typing animation
- **Boot Sequence**: Matrix-style initialization sequence on page load
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Security First**: No exposed webhook URLs or API keys in client code

## 🚀 Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/DCervelli853/claude-code-test&env=N8N_WEBHOOK_URL&envDescription=Your%20n8n%20webhook%20URL&envLink=https://docs.n8n.io/webhooks/)

1. **Click the deploy button above**
2. **Connect your GitHub repository**
3. **Set environment variable**: `N8N_WEBHOOK_URL` to your n8n webhook URL
4. **Deploy!** Your Matrix Terminal will be live in seconds

## 🛠 Local Development

### Quick Start (Recommended)

**macOS/Linux:**
```bash
./start_server.sh
```

**Windows:**
```batch
start_server.bat
```

### Manual Setup

1. **Start the proxy server:**
   ```bash
   python3 proxy_server.py
   ```

2. **Open your browser:**
   ```
   http://localhost:8080
   ```

## 🏗 Architecture

### Production (Vercel)
```
Browser → Vercel Serverless Function → n8n Cloud Webhook
```

### Development (Local)
```
Browser → Local Python Proxy → n8n Cloud Webhook
```

**Security Features:**
- Webhook URL hidden server-side
- Environment variables for sensitive data
- CORS handled automatically
- No API keys exposed to client

## 📁 Project Structure

### Production Files (Deployed to Vercel)
- **`index.html`** - Main Matrix Terminal interface
- **`style.css`** - Blue Matrix terminal styling with animations
- **`script.js`** - Smart webhook client with environment detection
- **`matrix-bg.js`** - Animated falling Matrix characters
- **`api/webhook.js`** - Secure Vercel serverless function
- **`vercel.json`** - Deployment configuration

### Development Files (Local Only)
- **`proxy_server.py`** - Local development proxy server
- **`test_webhook.html`** - Webhook connection testing page
- **`start_server.sh/.bat`** - Easy startup scripts
- **`.env.example`** - Environment variables template

## ⚙️ n8n Webhook Configuration

### n8n Workflow Setup:
1. **Create a webhook trigger node** in your n8n workflow
2. **Set method to GET** (the system sends GET requests)
3. **Access the message**: Use `{{ $request.query.message }}` in your workflow
4. **Return a response**: Plain text or JSON format

### Supported Response Formats:
```javascript
// Plain text (recommended)
"Hello from n8n!"

// JSON formats (all supported)
{"response": "Hello from n8n!"}
{"message": "Hello from n8n!"}
{"text": "Hello from n8n!"}
```

### Example n8n Workflow:
1. **Webhook Trigger** (GET method)
2. **Process message**: `{{ $request.query.message }}`
3. **Return response**: Your chatbot logic here

## 🧪 Testing & Debugging

### Development Testing
```bash
# Start local development server
./start_server.sh

# Visit testing page
http://localhost:8080/test_webhook.html
```

### Debug Console (Press F12)
```javascript
// Check current configuration
getConfigInfo()

// View logs in browser console
// All webhook requests are logged automatically
```

### Production Testing
- Deploy to Vercel and test the live URL
- Check Vercel function logs in dashboard
- Use browser developer tools for frontend debugging

## 🎨 Customization

### Visual Styling
Edit `style.css` to customize the interface:
```css
:root {
    --matrix-blue: #00bfff;        /* Primary blue color */
    --matrix-dark-blue: #0066cc;   /* Darker blue for timestamps */
    --matrix-bright-blue: #40e0ff; /* Bright blue for prompts */
}
```

### Matrix Background
Customize `matrix-bg.js`:
- **Character sets**: Add your own symbols or languages
- **Animation speed**: Adjust falling speed and density
- **Color variations**: Modify brightness and opacity

## 🚀 Deployment Guide

### Vercel Environment Variables

In your Vercel dashboard, add:
```
N8N_WEBHOOK_URL = https://your-n8n-instance.app.n8n.cloud/webhook/your-webhook-id
```

### Manual Deployment Steps

1. **Push to GitHub**: All files except those in `.gitignore`
2. **Connect to Vercel**: Import your GitHub repository
3. **Set environment variable**: `N8N_WEBHOOK_URL` in Vercel dashboard
4. **Deploy**: Automatic deployment on every push to main branch

## 🔧 Troubleshooting

### Local Development Issues
```bash
# Test if proxy server is running
curl http://localhost:8080/webhook?message=test

# Check logs
tail -f proxy_server.log

# Test n8n webhook directly
curl "YOUR_N8N_WEBHOOK_URL?message=test"
```

### Production Issues
- **Check Vercel function logs** for server-side errors
- **Verify environment variables** are set correctly
- **Test n8n webhook** independently to isolate issues
- **Check browser console** for client-side errors

### Common Solutions
- **Empty responses**: Check n8n workflow is active and returns data
- **CORS errors**: Handled automatically by the serverless function
- **Connection timeouts**: Check n8n webhook URL is accessible

## 🔒 Security Features

- ✅ **Webhook URL hidden** server-side in Vercel environment variables
- ✅ **No API keys exposed** in client-side code
- ✅ **CORS handled automatically** by serverless function
- ✅ **Request validation** and error handling
- ✅ **Rate limiting** available through Vercel
- ✅ **HTTPS enforced** in production

## 📱 Browser Compatibility

- ✅ **Chrome/Edge**: Full support
- ✅ **Firefox**: Full support
- ✅ **Safari**: Full support
- ✅ **Mobile**: Fully responsive design
- ✅ **Progressive Web App** ready

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally with `./start_server.sh`
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.