import { basicChatExample } from '../examples/basic-chat/index.js';
import { streamingExample } from '../examples/streaming/index.js';
import { functionCallingExample } from '../examples/function-calling/index.js';
import { codeAnalysisExample } from '../examples/image-analysis/index.js';

export class ClaudeCodeSDKExample {
  static async runBasicChat() {
    return await basicChatExample();
  }

  static async runStreaming() {
    return await streamingExample();
  }

  static async runFunctionCalling() {
    return await functionCallingExample();
  }

  static async runCodeAnalysis() {
    return await codeAnalysisExample();
  }

  static async runAll() {
    console.log('🚀 运行所有Claude Code SDK示例\n');
    
    const examples = [
      { name: '基础聊天', fn: this.runBasicChat },
      { name: '流式响应', fn: this.runStreaming },
      { name: '函数调用', fn: this.runFunctionCalling },
      { name: '代码分析', fn: this.runCodeAnalysis }
    ];

    for (const example of examples) {
      try {
        console.log(`\n${'='.repeat(50)}`);
        console.log(`开始运行: ${example.name}`);
        console.log(`${'='.repeat(50)}`);
        
        await example.fn();
        
        console.log(`\n✅ ${example.name} 完成\n`);
        
        // 等待一下再运行下一个示例
        await new Promise(resolve => setTimeout(resolve, 2000));
        
      } catch (error) {
        console.error(`❌ ${example.name} 失败:`, error);
      }
    }
  }
}

// CLI 入口
async function main() {
  const arg = process.argv[2];
  
  switch (arg) {
    case 'chat':
      await ClaudeCodeSDKExample.runBasicChat();
      break;
    case 'streaming':
      await ClaudeCodeSDKExample.runStreaming();
      break;
    case 'tools':
      await ClaudeCodeSDKExample.runFunctionCalling();
      break;
    case 'analysis':
      await ClaudeCodeSDKExample.runCodeAnalysis();
      break;
    case 'all':
      await ClaudeCodeSDKExample.runAll();
      break;
    default:
      console.log(`
🤖 Claude Code SDK 示例项目

使用方法:
  npm run chat        - 运行基础聊天示例
  npm run streaming   - 运行流式响应示例
  npm run tools       - 运行函数调用示例
  npm run analysis    - 运行代码分析示例
  npm run all         - 运行所有示例

或者直接使用:
  npx tsx src/index.ts [chat|streaming|tools|analysis|all]

环境变量:
  ANTHROPIC_API_KEY   - 必需，你的Anthropic API密钥
      `);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}