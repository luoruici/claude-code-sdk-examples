import { query } from "@anthropic-ai/claude-code";
import dotenv from 'dotenv';

// 加载.env文件
dotenv.config();

async function authDemo() {
  try {
    console.log('🔑 Claude Code SDK 认证演示');
    console.log('==========================\n');
    
    // 检查环境变量
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      console.error('❌ 未找到 ANTHROPIC_API_KEY 环境变量');
      console.log('请设置你的API密钥:');
      console.log('1. 在 .env 文件中: ANTHROPIC_API_KEY=your_key_here');
      console.log('2. 或者在命令行中: export ANTHROPIC_API_KEY=your_key_here');
      return;
    }
    
    console.log('✅ 找到 API 密钥:', apiKey.slice(0, 10) + '...' + apiKey.slice(-4));
    console.log('🚀 开始测试连接...\n');
    
    for await (const message of query({
      prompt: "请简单介绍一下你自己",
      options: {
        maxTurns: 1,
        customSystemPrompt: "简洁地介绍你是Claude Code，一个AI编程助手。"
      }
    })) {
      
      if (message.type === "system" && message.subtype === "init") {
        console.log('📊 系统信息:');
        console.log(`  - API密钥来源: ${message.apiKeySource}`);
        console.log(`  - 模型: ${message.model}`);
        console.log(`  - 可用工具: ${message.tools.join(', ')}`);
        console.log(`  - 会话ID: ${message.session_id}\n`);
        
      } else if (message.type === "assistant") {
        console.log('🤖 Claude回复:');
        const content = message.message.content[0];
        if (content.type === 'text') {
          console.log(content.text);
        }
        
      } else if (message.type === "result" && message.subtype === "success") {
        console.log('\n✅ 认证成功!');
        console.log(`💰 成本: $${message.total_cost_usd.toFixed(6)}`);
        console.log(`⏱️  耗时: ${message.duration_ms}ms`);
      }
    }
    
  } catch (error) {
    console.error('❌ 认证失败:', error);
    if (error instanceof Error) {
      if (error.message.includes('401')) {
        console.error('API密钥无效，请检查你的ANTHROPIC_API_KEY');
      } else if (error.message.includes('network') || error.message.includes('fetch')) {
        console.error('网络连接问题，请检查网络设置');
      }
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  authDemo();
}

export { authDemo };