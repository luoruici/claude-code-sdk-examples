# Claude Code SDK TypeScript 示例项目

这是一个完整的Claude Code SDK TypeScript示例项目，展示了如何使用Claude Code SDK进行各种AI编程任务。

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置API密钥

Claude Code SDK 支持多种方式获取API密钥：

#### 方法1：环境变量（推荐）
```bash
export ANTHROPIC_API_KEY=your_api_key_here
```

#### 方法2：.env文件
```bash
# 复制环境变量模板
cp .env.example .env

# 编辑 .env 文件，添加你的 Anthropic API Key
# ANTHROPIC_API_KEY=your_api_key_here
```

#### 方法3：Claude Code CLI配置
```bash
# 使用Claude Code CLI设置API密钥
npx @anthropic-ai/claude-code config set apiKey your_api_key_here
```

### 3. 运行示例

```bash
# 运行所有示例
npm run all

# 或者运行单个示例
npm run chat        # 基础聊天
npm run streaming   # 流式响应
npm run tools       # 函数调用
npm run analysis    # 代码分析
```

## 📁 项目结构

```
claude-sdk/
├── examples/           # 示例代码
│   ├── basic-chat/    # 基础聊天示例
│   ├── streaming/     # 流式响应示例
│   ├── function-calling/  # 函数调用示例
│   └── image-analysis/    # 代码分析示例
├── src/               # 主要源码
│   └── index.ts       # 入口文件
├── package.json       # 项目配置
├── tsconfig.json      # TypeScript 配置
└── README.md          # 项目说明
```

## 🔧 示例说明

### 基础聊天 (`examples/basic-chat/`)
展示如何使用Claude Code SDK进行简单的对话。

### 流式响应 (`examples/streaming/`)
演示如何处理Claude的实时响应流。

### 函数调用 (`examples/function-calling/`)
展示如何让Claude使用各种工具（文件读写、命令执行等）。

### 代码分析 (`examples/image-analysis/`)
演示Claude Code在代码分析和改进方面的能力。

## 📚 核心API

```typescript
import { query } from "@anthropic-ai/claude-code";

// 基本用法
for await (const message of query({
  prompt: "你的提示词",
  options: {
    maxTurns: 5,
    systemPrompt: "系统提示词",
    allowedTools: ["Read", "Write", "Bash"]
  }
})) {
  if (message.type === "result") {
    console.log(message.result);
  }
}
```

## 🛠 开发工具

```bash
# 类型检查
npm run type-check

# 代码检查
npm run lint

# 自动修复代码风格
npm run lint:fix

# 构建项目
npm run build
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issues 和 Pull Requests！