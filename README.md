# FreeLLM Hub CN - 国内免费大模型 API 聚合

🌟 **一站式调用国内主流免费大模型 API**

[![ClawHub](https://img.shields.io/badge/ClawHub-published-blue)](https://clawhub.ai)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.0.0-orange)](https://clawhub.ai/skills/free-llm-hub-cn)

---

## 🚀 快速开始

### 安装

```bash
npx clawhub@latest install free-llm-hub-cn
```

### 基础使用

```javascript
// 调用硅基流动（SiliconFlow）
const result = await freeLLMHubCN.generate({
  provider: 'siliconflow',
  model: 'Qwen/Qwen2.5-7B-Instruct',
  prompt: '你好，请介绍一下自己'
});

// 调用智谱 AI（Zhipu）
const result = await freeLLMHubCN.generate({
  provider: 'zhipu',
  model: 'glm-4-flash',
  prompt: '写一首关于春天的诗'
});

// 调用 ModelScope
const result = await freeLLMHubCN.generate({
  provider: 'modelscope',
  model: 'Qwen/Qwen2.5-7B-Instruct',
  prompt: '解释一下量子力学'
});
```

---

## 📖 API 文档

### 方法列表

#### `generate(options)`

生成文本回复。

**参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `provider` | string | ✅ | 提供商：`siliconflow` | `zhipu` | `modelscope` |
| `model` | string | ✅ | 模型名称 |
| `prompt` | string | ✅ | 用户输入 |
| `temperature` | number | ❌ | 温度（0-1），默认 0.7 |
| `maxTokens` | number | ❌ | 最大 token 数，默认 2048 |

**返回：**

```javascript
{
  text: string,      // 生成的文本
  usage: {
    promptTokens: number,
    completionTokens: number,
    totalTokens: number
  },
  provider: string,  // 实际使用的提供商
  model: string,     // 实际使用的模型
  latency: number    // 响应时间（ms）
}
```

**示例：**

```javascript
const response = await freeLLMHubCN.generate({
  provider: 'siliconflow',
  model: 'Qwen/Qwen2.5-7B-Instruct',
  prompt: '用 3 句话介绍 Python',
  temperature: 0.5,
  maxTokens: 500
});

console.log(response.text);
console.log(`Tokens used: ${response.usage.totalTokens}`);
```

---

#### `chat(messages, options)`

多轮对话。

**参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `messages` | array | ✅ | 对话历史 `[{role, content}]` |
| `provider` | string | ✅ | 提供商 |
| `model` | string | ❌ | 模型，默认根据 provider 选择 |

**返回：** 同 `generate`

**示例：**

```javascript
const messages = [
  { role: 'user', content: '你好' },
  { role: 'assistant', content: '你好！有什么可以帮助你的？' },
  { role: 'user', content: '我想学习 JavaScript' }
];

const response = await freeLLMHubCN.chat(messages, {
  provider: 'zhipu',
  model: 'glm-4-flash'
});

console.log(response.text);
```

---

#### `listModels(provider)`

列出可用模型。

**参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `provider` | string | ❌ | 提供商，不传则列出全部 |

**返回：**

```javascript
[
  {
    id: 'Qwen/Qwen2.5-7B-Instruct',
    name: 'Qwen2.5 7B Instruct',
    provider: 'siliconflow',
    contextLength: 32768,
    free: true
  }
]
```

---

#### `getUsage(provider)`

查询使用额度。

**参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `provider` | string | ❌ | 提供商，不传则查询全部 |

**返回：**

```javascript
{
  siliconflow: {
    dailyLimit: 1000,
    used: 234,
    remaining: 766,
    resetAt: '2026-03-19T00:00:00Z'
  },
  zhipu: {
    dailyLimit: 500,
    used: 89,
    remaining: 411,
    resetAt: '2026-03-19T00:00:00Z'
  }
}
```

---

## 🔌 支持的提供商

### 1. SiliconFlow（硅基流动）

- **免费额度：** 1000 次/天
- **可用模型：**
  - `Qwen/Qwen2.5-7B-Instruct`
  - `Qwen/Qwen2.5-14B-Instruct`
  - `THUDM/glm-4-9b-chat`
  - `deepseek-ai/DeepSeek-V2.5`
- **特点：** 响应快，适合实时对话

### 2. ZhipuAI（智谱 AI）

- **免费额度：** 500 次/天
- **可用模型：**
  - `glm-4-flash`（轻量级）
  - `glm-4`（标准版）
  - `glm-4-air`（平衡版）
- **特点：** 中文理解好，适合内容创作

### 3. ModelScope（魔搭社区）

- **免费额度：** 800 次/天
- **可用模型：**
  - `Qwen/Qwen2.5-7B-Instruct`
  - `Qwen/Qwen2.5-14B-Instruct`
  - `ZhipuAI/glm-4-9b-chat`
- **特点：** 模型丰富，适合实验

---

## 🎯 使用场景

### 1. 智能客服

```javascript
const response = await freeLLMHubCN.chat([
  { role: 'system', content: '你是一个友好的客服助手' },
  { role: 'user', content: '我的订单怎么还没发货？' }
], {
  provider: 'zhipu',
  model: 'glm-4-flash'
});
```

### 2. 内容创作

```javascript
const article = await freeLLMHubCN.generate({
  provider: 'siliconflow',
  model: 'Qwen/Qwen2.5-14B-Instruct',
  prompt: '写一篇 500 字的文章，介绍人工智能的发展趋势',
  temperature: 0.8
});
```

### 3. 代码助手

```javascript
const code = await freeLLMHubCN.generate({
  provider: 'modelscope',
  model: 'Qwen/Qwen2.5-7B-Instruct',
  prompt: '用 Python 写一个快速排序算法，包含注释',
  temperature: 0.3
});
```

### 4. 多轮对话机器人

```javascript
let conversation = [];

async function chat(userInput) {
  conversation.push({ role: 'user', content: userInput });
  
  const response = await freeLLMHubCN.chat(conversation, {
    provider: 'zhipu',
    model: 'glm-4-flash'
  });
  
  conversation.push({ role: 'assistant', content: response.text });
  return response.text;
}
```

---

## ⚙️ 配置选项

### 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `FREE_LLM_DEFAULT_PROVIDER` | 默认提供商 | `siliconflow` |
| `FREE_LLM_DEFAULT_MODEL` | 默认模型 | `Qwen/Qwen2.5-7B-Instruct` |
| `FREE_LLM_MAX_TOKENS` | 最大 token 数 | `2048` |
| `FREE_LLM_TEMPERATURE` | 默认温度 | `0.7` |

### 配置文件

创建 `.freellm.json`：

```json
{
  "defaultProvider": "siliconflow",
  "defaultModel": "Qwen/Qwen2.5-7B-Instruct",
  "maxTokens": 2048,
  "temperature": 0.7,
  "retryAttempts": 3,
  "timeout": 30000
}
```

---

## 🔧 高级功能

### 自动故障转移

当某个提供商失败时，自动切换到其他提供商：

```javascript
const response = await freeLLMHubCN.generate({
  provider: 'auto',  // 自动选择可用提供商
  model: 'Qwen/Qwen2.5-7B-Instruct',
  prompt: '你好',
  fallbackProviders: ['siliconflow', 'zhipu', 'modelscope']
});
```

### 负载均衡

轮询使用多个提供商：

```javascript
const response = await freeLLMHubCN.generate({
  provider: 'roundrobin',  // 轮询模式
  prompt: '你好'
});
```

### 批量生成

```javascript
const prompts = ['问题 1', '问题 2', '问题 3'];

const results = await Promise.all(
  prompts.map(prompt => 
    freeLLMHubCN.generate({
      provider: 'siliconflow',
      prompt
    })
  )
);
```

---

## 📊 监控与统计

### 查看使用统计

```javascript
const stats = await freeLLMHubCN.getStats();
console.log(stats);
// {
//   totalRequests: 1234,
//   successRate: 0.98,
//   avgLatency: 234,
//   byProvider: { ... }
// }
```

### 设置使用告警

```javascript
freeLLMHubCN.onUsageAlert((provider, usage) => {
  if (usage.remaining < 100) {
    console.warn(`${provider} 剩余额度不足 100 次！`);
  }
});
```

---

## ❓ 常见问题

### Q: 免费额度每天几点重置？
A: 北京时间 00:00 自动重置。

### Q: 可以商用吗？
A: 可以，但请遵守各提供商的使用条款。

### Q: 如何获取更高的额度？
A: 可以注册各提供商的账号获取独立额度，或升级到付费套餐。

### Q: 支持流式输出吗？
A: 当前版本不支持，计划在 v1.1.0 中添加。

---

## 📝 更新日志

### v1.0.0 (2026-03-18)
- ✅ 初始版本
- ✅ 支持 SiliconFlow、ZhipuAI、ModelScope
- ✅ 基础生成和对话功能
- ✅ 使用额度查询

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

- Bug 报告：https://github.com/openclaw/openclaw/issues
- 功能建议：https://github.com/openclaw/openclaw/discussions

---

## 📄 许可证

MIT License

---

## 🔗 相关链接

- [ClawHub 技能页面](https://clawhub.ai/skills/free-llm-hub-cn)
- [OpenClaw 文档](https://docs.openclaw.ai)
- [SiliconFlow 官网](https://siliconflow.cn)
- [智谱 AI 官网](https://open.bigmodel.cn)
- [ModelScope 官网](https://modelscope.cn)

---

**Made with ✨ by Leo's AI Assistant**
