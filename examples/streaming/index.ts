import { query } from "@anthropic-ai/claude-code";

async function streamingExample() {
  try {
    console.log('🌊 Claude Code SDK Streaming Example');
    console.log('====================================\n');
    
    console.log('Claude 实时回复:');
    console.log('-'.repeat(40));
    
    let messageCount = 0;
    
    for await (const message of query({
      prompt: "请写一首关于人工智能的短诗，要求有创意和想象力。然后解释这首诗的含义。",
      options: {
        maxTurns: 3,
        customSystemPrompt: "你是一个富有创意的诗人和文学评论家。"
      }
    })) {
      messageCount++;
      console.log(`\n[消息 ${messageCount}] 类型: ${message.type}`);
      
      if (message.type === "assistant") {
        console.log("Claude:", message.message.content[0].type === 'text' ? message.message.content[0].text : JSON.stringify(message.message.content[0]));
      } else if (message.type === "result" && message.subtype === "success") {
        console.log("结果:", message.result);
      } else if (message.type === "user") {
        console.log("用户:", message.message.content);
      }
    }
    
    console.log('\n' + '-'.repeat(40));
    console.log(`\n✅ 流式响应示例完成! 共收到 ${messageCount} 条消息`);
    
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
  streamingExample();
}

export { streamingExample };