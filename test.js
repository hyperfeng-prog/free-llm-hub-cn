#!/usr/bin/env node

/**
 * FreeLLM Hub CN - 测试文件
 */

const FreeLLMHubCN = require('./index');

async function runTests() {
  console.log('=== FreeLLM Hub CN 测试 ===\n');
  
  const hub = new FreeLLMHubCN();
  
  // 测试 1: 列出提供商
  console.log('测试 1: 列出提供商');
  FreeLLMHubCN.listProviders();
  
  // 测试 2: 列出模型
  console.log('\n测试 2: 列出硅基流动模型');
  FreeLLMHubCN.listModels('siliconflow');
  
  // 测试 3: 设置 API Key（示例，不会真正调用）
  console.log('\n测试 3: 设置 API Key');
  try {
    hub.setApiKey('siliconflow', 'test_key_123');
    console.log('✅ API Key 设置成功');
  } catch (error) {
    console.log('❌ API Key 设置失败:', error.message);
  }
  
  // 测试 4: 选择模型
  console.log('\n测试 4: 模型选择');
  const model = hub.selectModel('siliconflow', 'general');
  console.log('推荐模型:', model);
  
  // 测试 5: 获取最佳提供商
  console.log('\n测试 5: 获取最佳提供商');
  try {
    const best = hub.getBestProvider('general');
    console.log('最佳提供商:', best);
  } catch (error) {
    console.log('错误:', error.message);
  }
  
  console.log('\n=== 测试完成 ===');
}

runTests().catch(console.error);
