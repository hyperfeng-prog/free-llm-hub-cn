# FreeLLM Hub CN 🚀

**国内免费大模型 API 聚合服务**

一键调用硅基流动、智谱 AI、ModelScope 等平台的免费大模型 API，统一接口，开箱即用！

---

## ✨ 特性

- 🆓 **完全免费** - 聚合多个平台的免费额度
- 🔌 **统一接口** - 一个接口调用所有模型
- 🇨🇳 **国内友好** - 专为国内开发者设计
- 📦 **开箱即用** - 无需配置多个 API Key
- ⚡ **高性能** - 基于 Node.js 的轻量级服务

---

## 🎯 支持的模型提供商

| 提供商 | 免费额度 | 说明 |
|--------|----------|------|
| 硅基流动 | 1000 次/日 | Qwen、Llama 等开源模型 |
| 智谱 AI | 新用户¥10 | GLM-4、GLM-3-Turbo |
| ModelScope | 1000 次/日 | 阿里通义千问系列 |

---

## 🚀 快速开始

### 1. 安装

```bash
npx clawhub install free-llm-hub-cn
```

### 2. 配置

```bash
cd skills/free-llm-hub-cn
cp config.example.json config.json
# 编辑 config.json 填入您的 API Key（可选）
```

### 3. 启动服务

```bash
node server.js
```

服务启动在 `http://localhost:3000`

---

## 📖 API 使用

### 聊天接口

```bash
curl -X POST http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen-plus",
    "messages": [{"role": "user", "content": "你好"}]
  }'
```

### 可用模型

```bash
curl http://localhost:3000/v1/models
```

---

## 💡 使用示例

### Node.js

```javascript
const response = await fetch('http://localhost:3000/v1/chat/completions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'qwen-plus',
    messages: [{ role: 'user', content: '写一首诗' }]
  })
});
const data = await response.json();
console.log(data.choices[0].message.content);
```

### Python

```python
import requests

response = requests.post('http://localhost:3000/v1/chat/completions', json={
    'model': 'qwen-plus',
    'messages': [{'role': 'user', 'content': '写一首诗'}]
})
print(response.json()['choices'][0]['message']['content'])
```

---

## 🔧 配置说明

`config.json` 配置项：

```json
{
  "port": 3000,
  "providers": {
    "siliconflow": {
      "enabled": true,
      "apiKey": "YOUR_API_KEY"
    },
    "zhipu": {
      "enabled": true,
      "apiKey": "YOUR_API_KEY"
    },
    "modelscope": {
      "enabled": true,
      "apiKey": "YOUR_API_KEY"
    }
  }
}
```

---

## 📄 许可证

MIT License

---

## 👤 作者

- GitHub: [@hyperfeng-prog](https://github.com/hyperfeng-prog)
- Email: 106810831@qq.com

---

## 🙏 致谢

感谢以下平台提供免费额度：
- [硅基流动](https://cloud.siliconflow.cn/)
- [智谱 AI](https://open.bigmodel.cn/)
- [ModelScope](https://modelscope.cn/)

---

**⭐ 如果这个项目对你有帮助，请给个 Star！**
