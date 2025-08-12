import { query } from "@anthropic-ai/claude-code";

async function codeAnalysisExample() {
  try {
    console.log('📊 Claude Code SDK Code Analysis Example');
    console.log('========================================\n');
    
    console.log('Claude 分析代码:');
    console.log('-'.repeat(40));
    
    for await (const message of query({
      prompt: `请分析这个TypeScript项目的结构和代码质量：
      1. 检查项目结构是否合理
      2. 分析代码风格和最佳实践
      3. 提出改进建议
      4. 如果发现任何问题，请提供具体的解决方案`,
      options: {
        maxTurns: 8,
        customSystemPrompt: `你是一个资深的TypeScript开发专家和代码审查员，具有以下特点：
        - 熟悉TypeScript/JavaScript最佳实践
        - 关注代码质量、性能和可维护性
        - 能够提供具体的改进建议
        - 注重项目结构和架构设计`,
        allowedTools: ["Read", "LS", "Glob", "Grep", "Write"]
      }
    })) {
      
      if (message.type === "assistant") {
        console.log("🤖 Claude:", message.message.content[0].type === 'text' ? message.message.content[0].text : JSON.stringify(message.message.content[0]));
      } else if (message.type === "result") {
        if (message.subtype === "success") {
          console.log("✅ 工具执行成功");
        } else {
          console.log("❌ 工具执行失败:", message.subtype);
        }
      } else if (message.type === "user") {
        console.log("👤 用户:", message.message.content);
      }
    }
    
    console.log('\n' + '-'.repeat(40));
    console.log('\n✅ 代码分析示例完成!');
    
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
  codeAnalysisExample();
}

export { codeAnalysisExample };