# FreeLLM Hub CN Skill

## 技能元数据

```yaml
name: free-llm-hub-cn
version: 1.0.0
author: 畅享
description: 国内免费大模型 API 聚合 Hub
tags: [AI, 大模型，免费 API, 智谱 AI, 硅基流动，ModelScope, LLM]
category: AI 工具
```

## 激活条件

当用户提到：
- "免费大模型"
- "国内 API"
- "智谱 AI"
- "硅基流动"
- "ModelScope"
- "大模型 API"
- "LLM API"
- "AI API"

## 技能命令

### `free-llm-hub providers`
列出所有可用提供商。

### `free-llm-hub models <提供商>`
列出指定提供商的模型。

### `free-llm-hub chat <消息>`
发送消息到大模型。

### `free-llm-hub usage`
查看 API 用量统计。

### `free-llm-hub test`
测试所有提供商连接。

## 工作流程

```
用户请求调用大模型
   ↓
1. 选择最佳提供商（按优先级：硅基流动 > 智谱 > ModelScope）
   ↓
2. 选择合适模型（根据任务类型）
   ↓
3. 发送 API 请求
   ↓
4. 处理响应
   ↓
5. 返回结果 + 更新用量统计
```

## 提供商配置

```json
{
  "skills": {
    "free-llm-hub-cn": {
      "enabled": true,
      "providers": ["siliconflow", "zhipu", "modelscope"],
      "defaultProvider": "siliconflow",
      "autoSwitch": true,
      "maxRetries": 3
    }
  }
}
```

## API Key 配置

**用户需要自行注册并设置 API Keys：**

### 硅基流动（首选）
- **注册：** https://cloud.siliconflow.cn/
- **免费额度：** 1000 次/日 永久免费
- **设置：** `hub.setApiKey('siliconflow', 'YOUR_KEY')`

### 智谱 AI
- **注册：** https://open.bigmodel.cn/
- **免费额度：** 新用户¥10 + GLM-4-Flash 免费层
- **设置：** `hub.setApiKey('zhipu', 'YOUR_KEY')`

### ModelScope
- **注册：** https://modelscope.cn/
- **免费额度：** 1000 次/日 永久免费
- **设置：** `hub.setApiKey('modelscope', 'YOUR_KEY')`

## 模型推荐

### 按场景推荐

| 场景 | 推荐提供商 | 推荐模型 |
|------|------------|----------|
| 通用问答 | 硅基流动 | Qwen2.5-72B-Instruct |
| 快速问答 | 智谱 AI | glm-4-flash |
| 代码生成 | 硅基流动 | Qwen2.5-72B-Instruct |
| 长文本 | 智谱 AI | glm-4-long |
| 创意写作 | 硅基流动 | Yi-1.5-34B-Chat |
| 逻辑推理 | 智谱 AI | glm-4 |
| 学习研究 | ModelScope | qwen-max |

## 错误处理

| 错误 | 原因 | 解决方案 |
|------|------|----------|
| API Key 未设置 | 用户未配置 | 提示用户设置 API Key |
| 请求超时 | 网络问题 | 自动重试或切换提供商 |
| 用量超限 | 达到每日限额 | 切换其他提供商 |
| 模型不存在 | 模型 ID 错误 | 检查模型列表 |

## 性能优化

- **连接池** - 复用 HTTPS 连接
- **缓存** - 缓存常用响应
- **批量请求** - 支持批量调用
- **异步处理** - 非阻塞调用

## 安全

- **API Key 加密** - 本地加密存储
- **请求限流** - 避免触发提供商限流
- **数据脱敏** - 敏感信息过滤

## 商业化

**1.0 版本：** 免费上架（积累用户）

**2.0 版本（规划）：**
- 基础版：免费（3 家提供商）
- Pro 版：¥9.9/月（自动 API Key 管理、用量统计、高级模型）
- 企业版：¥99/月（私有部署、定制模型、优先支持）

## 上架 ClawHub

**配置：**
```json
{
  "name": "free-llm-hub-cn",
  "version": "1.0.0",
  "price": 0,
  "category": "AI 工具",
  "featured": true
}
```

**理由：**
1. ✅ 国内用户刚需（免费、无需翻墙）
2. ✅ 严格筛选（仅 3 家高质量提供商）
3. ✅ 权威调研（基于 Cherry Studio 清单 + 深度测试）
4. ✅ 第一 mover 优势（ClawHub 目前 0 技能）

## TODO

- [ ] 添加更多提供商（火山引擎、百度千帆等）
- [ ] 实现自动 API Key 轮换
- [ ] 添加 Web 界面
- [ ] 支持流式输出
- [ ] 添加模型 benchmark
- [ ] 企业版私有部署

## 更新日志

### v1.0.0 (2026-03-17)
- ✅ 集成 3 家国内免费大模型 API
- ✅ 自动 API 切换
- ✅ 统一 API 格式（OpenAI 兼容）
- ✅ 用量统计
- ✅ 智能模型推荐
- ✅ 权威调研（Cherry Studio 清单 + 深度测试）
