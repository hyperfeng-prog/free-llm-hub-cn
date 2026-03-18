#!/usr/bin/env node

/**
 * FreeLLM Hub CN - HTTP API Server
 * 
 * 提供 HTTP API 接口，支持 RapidAPI 上架
 */

const https = require('https');
const http = require('http');
const url = require('url');

// 提供商配置
const PROVIDERS = {
  siliconflow: {
    name: '硅基流动',
    baseUrl: 'https://api.siliconflow.cn/v1',
    models: [
      { id: 'Qwen/Qwen2.5-72B-Instruct', quality: 95, free: true, tasks: ['general', 'creative', 'code'] },
      { id: 'THUDM/glm-4-9b-chat', quality: 92, free: true, tasks: ['general', 'reasoning'] },
      { id: '01-ai/Yi-1.5-34B-Chat', quality: 90, free: true, tasks: ['general', 'creative'] },
      { id: 'internlm/internlm2_5-7b-chat', quality: 88, free: true, tasks: ['quick', 'general'] },
      { id: 'Pro/Qwen/Qwen2.5-7B-Instruct', quality: 85, free: true, tasks: ['quick', 'code'] },
    ],
    rateLimit: 1000,
    resetInterval: 86400000,
    apiKeyRequired: true,
    note: '首选推荐 - 1000 次/日永久免费，20+ 高质量模型',
    registerUrl: 'https://cloud.siliconflow.cn/',
  },
  zhipu: {
    name: '智谱 AI',
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
    models: [
      { id: 'glm-4-flash', quality: 90, free: true, tasks: ['quick', 'general'] },
      { id: 'glm-4', quality: 95, free: true, tasks: ['general', 'reasoning', 'code'] },
      { id: 'glm-4-air', quality: 93, free: true, tasks: ['general', 'creative'] },
      { id: 'glm-4-long', quality: 92, free: true, tasks: ['long-context'] },
      { id: 'glm-4-flashx', quality: 88, free: true, tasks: ['quick'] },
    ],
    rateLimit: 10000,
    resetInterval: 86400000,
    apiKeyRequired: true,
    note: '新用户送¥10，GLM-4-Flash 免费层永久免费',
    registerUrl: 'https://open.bigmodel.cn/',
  },
  modelscope: {
    name: 'ModelScope(阿里)',
    baseUrl: 'https://api-inference.modelscope.cn/v1',
    models: [
      { id: 'qwen-max', quality: 95, free: true, tasks: ['general', 'creative'] },
      { id: 'qwen-plus', quality: 90, free: true, tasks: ['general'] },
      { id: 'chatglm3-6b', quality: 82, free: true, tasks: ['quick', 'general'] },
      { id: 'llama-2-7b-chat', quality: 80, free: true, tasks: ['general'] },
      { id: 'baichuan2-7b-chat', quality: 81, free: true, tasks: ['general'] },
      { id: 'yi-34b-chat', quality: 85, free: true, tasks: ['general', 'reasoning'] },
    ],
    rateLimit: 1000,
    resetInterval: 86400000,
    apiKeyRequired: true,
    note: '数百开源模型，适合学习研究',
    registerUrl: 'https://modelscope.cn/',
  },
};

// API 配置
const API_CONFIG = {
  port: process.env.PORT || 3000,
  apiKey: process.env.API_KEY || null,
  rateLimit: 1000, // 每小时请求限制
  timeout: 30000,
};

// 用量统计
const usage = {
  total: 0,
  byProvider: {},
  byUser: {},
  hourly: {},
};

// 初始化用量
for (const provider of Object.keys(PROVIDERS)) {
  usage.byProvider[provider] = 0;
}

// API Key 验证
function verifyApiKey(reqApiKey) {
  if (!API_CONFIG.apiKey) {
    return true; // 未设置 API Key 时开放访问
  }
  return reqApiKey === API_CONFIG.apiKey;
}

// 速率限制检查
function checkRateLimit(clientIp) {
  const now = Date.now();
  const hourKey = Math.floor(now / 3600000).toString();
  
  if (!usage.hourly[hourKey]) {
    usage.hourly[hourKey] = {};
  }
  
  if (!usage.hourly[hourKey][clientIp]) {
    usage.hourly[hourKey][clientIp] = 0;
  }
  
  usage.hourly[hourKey][clientIp]++;
  
  return usage.hourly[hourKey][clientIp] <= API_CONFIG.rateLimit;
}

// 获取客户端 IP
function getClientIp(req) {
  return req.headers['x-forwarded-for']?.split(',')[0] || 
         req.headers['x-real-ip'] || 
         req.socket.remoteAddress || 
         'unknown';
}

// 发送 JSON 响应
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// 发送错误响应
function sendError(res, statusCode, message, details = {}) {
  sendJson(res, statusCode, {
    error: {
      code: statusCode,
      message,
      ...details,
    },
  });
}

// 选择最佳模型
function selectModel(provider, task = 'general') {
  const models = PROVIDERS[provider].models;
  const bestModel = models.find(m => m.tasks.includes(task)) || models[0];
  return bestModel.id;
}

// 发送 API 请求
function sendApiRequest(providerConfig, apiKey, body) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL('/chat/completions', providerConfig.baseUrl);
    const requestBody = JSON.stringify(body);

    const options = {
      hostname: urlObj.hostname,
      port: 443,
      path: urlObj.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'Content-Length': Buffer.byteLength(requestBody),
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          if (res.statusCode >= 400) {
            reject(new Error(result.error?.message || `API Error: ${res.statusCode}`));
          } else {
            resolve(result);
          }
        } catch (e) {
          reject(new Error(`响应解析失败：${e.message}`));
        }
      });
    });

    req.on('error', reject);
    req.setTimeout(API_CONFIG.timeout, () => {
      req.destroy();
      reject(new Error('请求超时'));
    });

    req.write(requestBody);
    req.end();
  });
}

// HTTP 请求处理
async function handleRequest(req, res) {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;
  const clientIp = getClientIp(req);

  console.log(`[${new Date().toISOString()}] ${method} ${pathname} from ${clientIp}`);

  // CORS 处理
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-API-Key');

  if (method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // API Key 验证
  const reqApiKey = req.headers['x-api-key'] || req.headers['authorization']?.replace('Bearer ', '');
  if (!verifyApiKey(reqApiKey)) {
    return sendError(res, 401, 'Invalid API Key');
  }

  // 速率限制
  if (!checkRateLimit(clientIp)) {
    return sendError(res, 429, 'Rate limit exceeded', {
      limit: API_CONFIG.rateLimit,
      period: 'hour',
    });
  }

  // 路由处理
  try {
    if (pathname === '/health') {
      return handleHealth(res);
    }
    
    if (pathname === '/providers') {
      return handleProviders(res);
    }
    
    if (pathname === '/models') {
      return handleModels(parsedUrl.query.provider, res);
    }
    
    if (pathname === '/v1/chat/completions' && method === 'POST') {
      return handleChatCompletions(req, res);
    }
    
    if (pathname === '/usage' && method === 'GET') {
      return handleUsage(res);
    }

    return sendError(res, 404, 'Not Found', { pathname });
  } catch (error) {
    console.error('Error handling request:', error);
    return sendError(res, 500, 'Internal Server Error', {
      message: error.message,
    });
  }
}

// 健康检查
function handleHealth(res) {
  sendJson(res, 200, {
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    providers: Object.keys(PROVIDERS),
  });
}

// 列出提供商
function handleProviders(res) {
  const providers = Object.entries(PROVIDERS).map(([key, config]) => ({
    id: key,
    name: config.name,
    note: config.note,
    rateLimit: config.rateLimit,
    models: config.models.length,
    registerUrl: config.registerUrl,
  }));

  sendJson(res, 200, { providers });
}

// 列出模型
function handleModels(provider, res) {
  if (!provider) {
    return sendError(res, 400, 'Missing provider parameter');
  }

  const config = PROVIDERS[provider];
  if (!config) {
    return sendError(res, 404, 'Provider not found', {
      available: Object.keys(PROVIDERS),
    });
  }

  sendJson(res, 200, {
    provider,
    models: config.models,
  });
}

// 聊天完成
async function handleChatCompletions(req, res) {
  let body = '';
  
  for await (const chunk of req) {
    body += chunk;
  }

  let requestBody;
  try {
    requestBody = JSON.parse(body);
  } catch (e) {
    return sendError(res, 400, 'Invalid JSON');
  }

  const {
    model,
    messages,
    temperature = 0.7,
    max_tokens = 2048,
    provider,
    task = 'general',
  } = requestBody;

  if (!messages || !Array.isArray(messages)) {
    return sendError(res, 400, 'Missing or invalid messages');
  }

  // 确定提供商
  let selectedProvider = provider;
  if (!selectedProvider) {
    // 自动选择：硅基流动 > 智谱 > ModelScope
    selectedProvider = 'siliconflow';
  }

  const providerConfig = PROVIDERS[selectedProvider];
  if (!providerConfig) {
    return sendError(res, 400, 'Invalid provider', {
      available: Object.keys(PROVIDERS),
    });
  }

  // 获取 API Key（从环境变量或请求头）
  const apiKey = process.env[`${selectedProvider.toUpperCase()}_API_KEY`] || 
                 req.headers['x-provider-api-key'];
  
  if (!apiKey) {
    return sendError(res, 400, `Missing API key for ${providerConfig.name}`, {
      registerUrl: providerConfig.registerUrl,
    });
  }

  // 选择模型
  const selectedModel = model || selectModel(selectedProvider, task);

  console.log(`Calling ${providerConfig.name} with model ${selectedModel}`);

  try {
    const apiBody = {
      model: selectedModel,
      messages,
      temperature,
      max_tokens,
    };

    const response = await sendApiRequest(providerConfig, apiKey, apiBody);

    // 更新用量
    usage.total++;
    usage.byProvider[selectedProvider]++;

    sendJson(res, 200, {
      ...response,
      _meta: {
        provider: selectedProvider,
        model: selectedModel,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('API error:', error);
    sendError(res, 502, 'Upstream API error', {
      message: error.message,
      provider: selectedProvider,
    });
  }
}

// 用量统计
function handleUsage(res) {
  sendJson(res, 200, {
    total: usage.total,
    byProvider: usage.byProvider,
    rateLimit: API_CONFIG.rateLimit,
    period: 'hour',
  });
}

// 启动服务器
const server = http.createServer(handleRequest);

server.listen(API_CONFIG.port, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║          FreeLLM Hub CN - HTTP API Server              ║
╠════════════════════════════════════════════════════════╣
║  Status: Running                                       ║
║  Port: ${API_CONFIG.port}                                        ║
║  API Key: ${API_CONFIG.apiKey ? 'Set' : 'Not configured'}                            ║
║  Rate Limit: ${API_CONFIG.rateLimit}/hour                        ║
╠════════════════════════════════════════════════════════╣
║  Endpoints:                                            ║
║  GET  /health           - Health check                 ║
║  GET  /providers        - List providers               ║
║  GET  /models?provider= - List models                  ║
║  POST /v1/chat/completions - Chat API (OpenAI compat) ║
║  GET  /usage            - Usage statistics             ║
╚════════════════════════════════════════════════════════╝
  `);
});

module.exports = { server, PROVIDERS, API_CONFIG };
