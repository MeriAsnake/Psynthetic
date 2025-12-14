const { SiteChecker } = require('broken-link-checker');

const siteChecker = new SiteChecker({
  excludeExternalLinks: true,
  filterLevel: 1
}, {
  link: function(result) {
    if (result.broken) {
      console.log(`❌ BROKEN: ${result.url.original} -> ${result.brokenReason}`);
    } else {
      console.log(`✅ OK: ${result.url.original}`);
    }
  },
  end: function() {
    console.log('\n🔍 Link check complete!');
  }
});

const siteUrl = process.argv[2] || 'http://localhost:3000';
console.log(`🚀 Testing links on: ${siteUrl}\n`);

siteChecker.enqueue(siteUrl);