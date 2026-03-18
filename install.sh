#!/bin/bash
# FreeLLM Hub CN 安装脚本

echo "🚀 安装 FreeLLM Hub CN (国内版)..."

SKILL_DIR="/root/.openclaw/workspace/skills/free-llm-hub-cn"

# 检查目录
if [ ! -d "$SKILL_DIR" ]; then
    echo "❌ 技能目录不存在"
    exit 1
fi

# 创建缓存目录
mkdir -p "$SKILL_DIR/cache"

# 设置执行权限
chmod +x "$SKILL_DIR/index.js"

# 创建命令链接
mkdir -p /root/.openclaw/workspace/bin
ln -sf "$SKILL_DIR/index.js" /root/.openclaw/workspace/bin/free-llm 2>/dev/null || true

echo ""
echo "✅ 安装完成!"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "下一步配置:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "1. 获取免费 API Keys (推荐按顺序获取):"
echo ""
echo "   🥇 智谱 AI (推荐首选)"
echo "      https://open.bigmodel.cn/"
echo "      新用户送¥10 额度"
echo ""
echo "   🥈 阿里云·通义千问"
echo "      https://dashscope.console.aliyun.com/"
echo "      新用户送¥18 额度"
echo ""
echo "   🥉 Kimi(月之暗面)"
echo "      https://platform.moonshot.cn/"
echo "      每日 100 次免费"
echo ""
echo "   百度·文心一言"
echo "      https://console.bce.baidu.com/qianfan/"
echo "      每日 1000 次免费"
echo ""
echo "   硅基流动"
echo "      https://cloud.siliconflow.cn/"
echo "      每日 1000 次免费"
echo ""
echo "2. 编辑 openclaw.json，添加 API Keys:"
echo ""
echo '   {'
echo '     "apiKeys": {'
echo '       "zhipu": "你的智谱 API Key",'
echo '       "aliyun": "你的阿里云 API Key",'
echo '       "kimi": "你的 Kimi API Key"'
echo '     }'
echo '   }'
echo ""
echo "3. 测试:"
echo ""
echo "   free-llm status    # 查看状态"
echo "   free-llm list      # 列出模型"
echo "   free-llm rules     # 查看任务匹配规则"
echo "   free-llm ask '你好' # 测试提问"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "💡 提示：至少配置 1 个 API Key 才能使用"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
