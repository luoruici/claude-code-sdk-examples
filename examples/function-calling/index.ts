import { query } from "@anthropic-ai/claude-code";

async function functionCallingExample() {
  try {
    console.log('🔧 Claude Code SDK Function Calling Example');
    console.log('============================================\n');
    
    console.log('Claude 使用工具进行任务:');
    console.log('-'.repeat(40));
    
    for await (const message of query({
      prompt: "请帮我分析当前目录的结构，然后创建一个简单的README.md文件，内容包含项目说明。",
      options: {
        maxTurns: 5,
        customSystemPrompt: "你是一个有经验的项目管理专家，善于分析项目结构和编写文档。",
        allowedTools: ["Read", "Write", "LS", "Bash"]
      }
    })) {
      
      if (message.type === "assistant") {
        console.log("🤖 Claude:", message.message.content[0].type === 'text' ? message.message.content[0].text : JSON.stringify(message.message.content[0]));
      } else if (message.type === "result") {
        if (message.subtype === "success") {
          console.log("✅ 成功:", message.result);
        } else {
          console.log("❌ 失败:", message.subtype);
        }
      } else if (message.type === "user") {
        console.log("👤 用户:", message.message.content);
      }
    }
    
    console.log('\n' + '-'.repeat(40));
    console.log('\n✅ 函数调用示例完成!');
    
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
  functionCallingExample();
}

export { functionCallingExample };