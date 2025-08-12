import { query } from "@anthropic-ai/claude-code";
import dotenv from 'dotenv';

// 加载.env文件
dotenv.config();

async function basicChatExample() {
  try {
    console.log('🤖 Claude Code SDK Basic Chat Example');
    console.log('=====================================\n');
    
    console.log('Claude 回复:');
    console.log('-'.repeat(40));
    
    for await (const message of query({
      prompt: "你当前在用什么模型？",
      options: {
        maxTurns: 2,
        customSystemPrompt: "You are Claude Code, an AI assistant specialized in coding tasks."
      }
    })) {
      if (message.type === "result" && message.subtype === "success") {
        console.log(message.result);
      } else if (message.type === "assistant") {
        console.log(message.message.content[0].type === 'text' ? message.message.content[0].text : JSON.stringify(message.message.content[0]));
      }
    }
    
    console.log('\n✅ 基础聊天示例完成!');
    
  } catch (error) {
    console.error('❌ 错误:', error);
    if (error instanceof Error) {
      if (error.message.includes('ANTHROPIC_API_KEY')) {
        console.error('请设置环境变量: export ANTHROPIC_API_KEY=your_api_key_here');
      }
    }
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  basicChatExample();
}

export { basicChatExample };