# ccall

> 基于 Claude Code 开源复刻的终端 AI 编程助手，支持 DeepSeek / OpenAI 兼容 API。

## 快速开始

```
git clone https://github.com/yourdadisco/ccall.git
cd ccall
bash setup.sh
ccall
```

`setup.sh` 会自动：
1. 检测/安装 Bun 运行时
2. 安装项目依赖
3. 编译项目
4. 引导输入 DeepSeek API Key
5. 创建 `ccall` 终端命令

## 使用方式

```
ccall                    交互式 REPL
ccall -p "你的问题"      单次查询
ccall --help             查看帮助
ccall --version          查看版本
```

## 配置

默认使用 DeepSeek API，通过环境变量配置：

```
export OPENAI_API_KEY=sk-xxx
export OPENAI_BASE_URL=https://api.deepseek.com/v1
export OPENAI_MODEL=deepseek-chat
```

也支持 OpenAI / Anthropic / Gemini / Grok 等。

## 致谢

- [claude-code-best/claude-code](https://github.com/claude-code-best/claude-code) — 本项目的基础
