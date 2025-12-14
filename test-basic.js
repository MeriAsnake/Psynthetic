const https = require('https');
const http = require('http');

// Basic tests for key pages
const tests = [
  { name: 'Homepage', url: '/' },
  { name: 'Datasets', url: '/datasets' },
  { name: 'Login', url: '/auth/login' },
  { name: 'Signup', url: '/auth/signup' },
  { name: 'About', url: '/about' },
  { name: 'Contact', url: '/contact' }
];

const baseUrl = process.argv[2] || 'http://localhost:3000';

function testUrl(url) {
  return new Promise((resolve) => {
    const client = url.startsWith('https') ? https : http;
    
    client.get(url, (res) => {
      resolve({
        status: res.statusCode,
        ok: res.statusCode >= 200 && res.statusCode < 400
      });
    }).on('error', () => {
      resolve({ status: 'ERROR', ok: false });
    });
  });
}

async function runTests() {
  console.log(`🧪 Testing basic functionality on: ${baseUrl}\n\n`);
  
  let passed = 0;
  let failed = 0;
  
  for (const test of tests) {
    const fullUrl = baseUrl + test.url;
    const result = await testUrl(fullUrl);
    
    if (result.ok) {
      console.log(`✅ ${test.name}: ${result.status}`);
      passed++;
    } else {
      console.log(`❌ ${test.name}: ${result.status}`);
      failed++;
    }
  }
  
  console.log(`\n📊 Results: ${passed} passed, ${failed} failed`);
  
  if (failed === 0) {
    console.log('🎉 All tests passed!');
  } else {
    console.log('⚠️  Some tests failed - check your routes');
    process.exit(1);
  }
}

runTests();