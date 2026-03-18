# FreeLLM Hub CN

**国内免费大模型 API 聚合 Hub - 一键调用智谱 AI、硅基流动、ModelScope 等优质免费 API**

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E=18.0.0-brightgreen)

---

## 🎯 功能特性

- ✅ **3 家优质免费 API** - 硅基流动/智谱 AI/ModelScope，严格筛选
- ✅ **自动 API 切换** - 故障自动转移，保证可用性
- ✅ **统一 API 格式** - OpenAI 兼容，迁移零成本
- ✅ **用量统计** - 实时监控各提供商用量
- ✅ **智能路由** - 按场景自动推荐最佳模型
- ✅ **国内直连** - 无需翻墙，延迟低

---

## 📦 安装

```bash
# 通过 OpenClaw 技能系统
openclaw skills install free-llm-hub-cn

# 或手动安装
git clone https://github.com/openclaw/skills.git
cd skills/free-llm-hub-cn
npm install
```

---

## 🚀 快速开始

### 1. 查看可用提供商

```bash
node index.js providers
```

输出：
```
=== 国内免费大模型 API 提供商 ===

🔹 硅基流动 (siliconflow)
   首选推荐 - 1000 次/日永久免费，20+ 高质量模型
   免费额度：1000 次/日
   注册：https://cloud.siliconflow.cn/
   模型数量：5

🔹 智谱 AI (zhipu)
   新用户送¥10，GLM-4-Flash 免费层永久免费
   免费额度：10000 次/日
   注册：https://open.bigmodel.cn/
   模型数量：5

🔹 ModelScope(阿里) (modelscope)
   数百开源模型，适合学习研究
   免费额度：1000 次/日
   注册：https://modelscope.cn/
   模型数量：6
```

### 2. 设置 API Keys

```javascript
const FreeLLMHubCN = require('./free-llm-hub-cn');
const hub = new FreeLLMHubCN();

// 设置 API Keys（至少设置一个）
hub.setApiKey('siliconflow', 'YOUR_SILICONFLOW_API_KEY');
hub.setApiKey('zhipu', 'YOUR_ZHIPU_API_KEY');
hub.setApiKey('modelscope', 'YOUR_MODELSCOPE_API_KEY');
```

### 3. 发送消息

```javascript
// 简单调用（自动选择最佳提供商）
const response = await hub.chat('你好，请介绍一下自己');
console.log(response.choices[0].message.content);

// 指定提供商
const response = await hub.chat('写一首诗', { 
  provider: 'siliconflow',
  task: 'creative'
});

// 指定模型
const response = await hub.chat('解释量子力学', {
  provider: 'zhipu',
  model: 'glm-4-flash',
  temperature: 0.8,
  maxTokens: 1024
});
```

### 4. 命令行调用

```bash
# 发送消息
node index.js chat "你好"

# 查看用量
node index.js usage

# 测试连接
node index.js test

# 查看模型列表
node index.js models siliconflow
```

---

## 📊 提供商对比

| 提供商 | 免费额度 | 模型质量 | 稳定性 | 推荐场景 |
|--------|----------|----------|--------|----------|
| **硅基流动** ⭐⭐⭐⭐⭐ | 1000 次/日 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 首选，通用场景 |
| **智谱 AI** ⭐⭐⭐⭐⭐ | ¥10+ 免费层 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 中文任务、长文本 |
| **ModelScope** ⭐⭐⭐⭐ | 1000 次/日 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | 学习研究、模型测试 |

---

## 🎨 模型推荐

### 硅基流动
| 模型 | 质量 | 适用场景 |
|------|------|----------|
| Qwen2.5-72B-Instruct | ⭐⭐⭐⭐⭐ | 通用、创作、代码 |
| THUDM/glm-4-9b-chat | ⭐⭐⭐⭐⭐ | 通用、推理 |
| Yi-1.5-34B-Chat | ⭐⭐⭐⭐ | 通用、创作 |

### 智谱 AI
| 模型 | 质量 | 适用场景 |
|------|------|----------|
| glm-4-flash | ⭐⭐⭐⭐ | 快速问答 |
| glm-4 | ⭐⭐⭐⭐⭐ | 通用、推理、代码 |
| glm-4-air | ⭐⭐⭐⭐⭐ | 通用、创作 |
| glm-4-long | ⭐⭐⭐⭐ | 长文本 |

### ModelScope
| 模型 | 质量 | 适用场景 |
|------|------|----------|
| qwen-max | ⭐⭐⭐⭐⭐ | 通用、创作 |
| qwen-plus | ⭐⭐⭐⭐ | 通用 |
| yi-34b-chat | ⭐⭐⭐⭐ | 通用、推理 |

---

## 📁 文件结构

```
free-llm-hub-cn/
├── index.js          # 主程序
├── package.json      # 依赖配置
├── SKILL.md          # 技能配置
├── README.md         # 使用文档
├── .clawhub.json     # ClawHub 上架配置
└── test.js           # 测试文件
```

---

## 🔧 配置选项

```javascript
const hub = new FreeLLMHubCN({
  defaultProvider: 'siliconflow',  // 默认提供商
  autoSwitch: true,                // 自动故障切换
  maxRetries: 3,                   // 最大重试次数
  timeout: 30000,                  // 超时时间 (ms)
});
```

---

## 📈 用量统计

```javascript
// 查看用量
hub.getUsage();

// 重置用量
hub.resetUsage();
```

输出示例：
```
=== API 用量统计 ===

硅基流动：45/1000 (4.50%)
智谱 AI: 23/10000 (0.23%)
ModelScope: 12/1000 (1.20%)
```

---

## 🧪 测试

```bash
# 运行测试
node test.js

# 或
npm test
```

---

## 📝 注册指南

### 硅基流动（首选）
1. 访问 https://cloud.siliconflow.cn/
2. 邮箱/手机号注册
3. 控制台 → API Keys → 创建
4. 复制 API Key

### 智谱 AI
1. 访问 https://open.bigmodel.cn/
2. 手机号注册
3. 实名认证（需要身份证）
4. 控制台 → API Keys → 创建

### ModelScope
1. 访问 https://modelscope.cn/
2. 阿里云账号登录（可用邮箱注册）
3. 控制台 → API 管理 → 创建

---

## ⚠️ 注意事项

1. **API Key 安全** - 不要提交到代码仓库
2. **用量限制** - 注意各提供商的每日限额
3. **速率限制** - 避免高频调用触发限流
4. **数据隐私** - 敏感数据谨慎使用

---

## 🔄 更新日志

### v1.0.0 (2026-03-17)
- ✅ 集成 3 家国内免费大模型 API
- ✅ 自动 API 切换
- ✅ 统一 API 格式（OpenAI 兼容）
- ✅ 用量统计
- ✅ 智能模型推荐

---

## 📄 许可证

MIT License

---

## 👤 作者

畅享 <chanxiang@openclaw.ai>

---

## 🔗 链接

- **ClawHub:** https://clawhub.ai/
- **OpenClaw:** https://openclaw.ai/
- **文档:** https://docs.openclaw.ai/
