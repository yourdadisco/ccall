#!/bin/bash
# ccall — 一键安装脚本 (基于 Claude Code)
# 用法: bash setup.sh

set -e

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

echo "=============================="
echo " ccall 安装脚本"
echo " (基于 Claude Code 开源复刻)"
echo "=============================="
echo ""

# 1. 检查 Bun
if ! command -v bun &>/dev/null; then
  echo "[1/5] Bun 未安装，正在安装..."
  curl -fsSL https://bun.sh/install | bash
  export PATH="$HOME/.bun/bin:$PATH"
else
  echo "[1/5] Bun 已安装 ✓"
fi

# 2. 安装依赖
echo "[2/5] 安装项目依赖..."
bun install

# 3. 编译
echo "[3/5] 编译项目..."
bun run build
echo "   编译完成 ✓"

# 4. 读取 API Key
echo ""
echo "[4/5] 配置 DeepSeek API Key"
echo "    (从 https://platform.deepseek.com/api_keys 获取)"
echo "    按回车跳过（后续可通过环境变量 OPENAI_API_KEY 设置）"
echo ""
read -rp "输入你的 DeepSeek API Key: " api_key

# 5. 创建 ccall 命令
echo "[5/5] 创建 ccall 终端命令..."

# Git Bash / Linux / macOS
CMD_PATH="/usr/local/bin/ccall"
if [ -d "/c/Users/$USER/bin" ]; then
  CMD_PATH="/c/Users/$USER/bin/ccall"
elif [ -d "$HOME/bin" ]; then
  CMD_PATH="$HOME/bin/ccall"
fi

cat > "$CMD_PATH" << 'SCRIPT'
#!/bin/bash
cd "PROJECT_DIR_PLACEHOLDER" || exit 1
export CLAUDE_CODE_USE_OPENAI=1
export OPENAI_API_KEY="KEY_PLACEHOLDER"
export OPENAI_BASE_URL="https://api.deepseek.com/v1"
export OPENAI_MODEL="deepseek-chat"
exec bun run ./dist/cli-bun.js "$@"
SCRIPT

# Replace placeholders
sed -i "s|PROJECT_DIR_PLACEHOLDER|$PROJECT_DIR|g" "$CMD_PATH"
sed -i "s|KEY_PLACEHOLDER|$api_key|g" "$CMD_PATH"
chmod +x "$CMD_PATH"

# Windows .cmd
if [ -d "/c/Users/$USER/AppData/Roaming/npm" ]; then
  cat > "/c/Users/$USER/AppData/Roaming/npm/ccall.cmd" << CMDEOF
@echo off
cd /d "$PROJECT_DIR" || exit /b 1
set CLAUDE_CODE_USE_OPENAI=1
set OPENAI_API_KEY=$api_key
set OPENAI_BASE_URL=https://api.deepseek.com/v1
set OPENAI_MODEL=deepseek-chat
.\dist\cli-bun.js %*
CMDEOF
  echo "    Windows 命令已创建 ✓"
fi

echo ""
echo "=============================="
echo " 安装完成！"
echo "=============================="
echo ""
echo "在新终端中执行:"
echo "   ccall                   启动交互模式"
echo "   ccall -p \"你的问题\"      单次查询"
echo ""

if [ -z "$api_key" ]; then
  echo "⚠️  未设置 API Key，启动前请设置环境变量:"
  echo "   export OPENAI_API_KEY=sk-..."
fi
