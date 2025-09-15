/**
 * Vercel Serverless Function - n8n Webhook Proxy
 * Securely proxies requests to n8n webhook without exposing the URL to clients
 */

export default async function handler(req, res) {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // Only allow GET and POST methods
    if (!['GET', 'POST'].includes(req.method)) {
        res.status(405).json({ error: 'Method not allowed' });
        return;
    }

    try {
        // Get the n8n webhook URL from environment variables
        const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;

        if (!n8nWebhookUrl) {
            console.error('N8N_WEBHOOK_URL environment variable not set');
            res.status(500).json({
                error: 'Webhook configuration error',
                timestamp: new Date().toISOString()
            });
            return;
        }

        let message = '';

        // Extract message from request
        if (req.method === 'GET') {
            message = req.query.message || '';
        } else if (req.method === 'POST') {
            const body = req.body;
            message = body?.message || '';
        }

        if (!message) {
            res.status(400).json({
                error: 'Missing message parameter',
                timestamp: new Date().toISOString()
            });
            return;
        }

        // Build the webhook URL with message parameter
        const webhookUrl = `${n8nWebhookUrl}?message=${encodeURIComponent(message)}`;

        console.log(`Proxying request to n8n webhook for message: ${message.substring(0, 50)}...`);

        // Forward request to n8n webhook
        const response = await fetch(webhookUrl, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'Matrix-Terminal-Proxy/1.0'
            }
        });

        if (!response.ok) {
            throw new Error(`n8n webhook returned ${response.status}: ${response.statusText}`);
        }

        const responseText = await response.text();
        console.log(`n8n response received: ${responseText.substring(0, 100)}...`);

        // Try to parse as JSON, fallback to plain text
        let responseData;
        try {
            responseData = JSON.parse(responseText);
        } catch (jsonError) {
            // If not JSON, wrap in response object
            responseData = { response: responseText };
        }

        // Return the response
        res.status(200).json(responseData);

    } catch (error) {
        console.error('Webhook proxy error:', error);

        res.status(502).json({
            error: 'Failed to connect to chatbot service',
            message: error.message,
            timestamp: new Date().toISOString()
        });
    }
}

// Export named function for better debugging
export { handler as webhook };