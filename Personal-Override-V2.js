// Clash Mi JS override V2.0. Preserve subscription rules and proxy groups.
function main(config) {
  var direct = ['boc.cn','bankofchina.com','cbhb.com.cn','citicbank.com','ecitic.com','spdb.com.cn','spdb.com','citics.com','zts.com.cn','qlzq.com.cn','95516.com','unionpay.com','unionpayintl.com','qq.com','weixin.com','wechat.com','gtimg.com','qpic.cn','qlogo.cn','tenpay.com','servicewechat.com'];
  var ai = ['apple-relay.apple.com','apple-relay.cloudflare.com','apple-relay.fastly-edge.com','guzzoni.apple.com','smoot.apple.com','cp4.cloudflare.com','openai.com','chatgpt.com','oaistatic.com','oaiusercontent.com'];
  // Community candidates, not confirmed as required by Apple.
  var optional = ['gateway.icloud.com','eligibility.apple.com','eligibility.apple','api-siri-prod.apple.com','apple-relay.akamaized.net','apple-relay.mask.apple-dns.net'];
  var groups = config['proxy-groups'] || [];
  var group = groups.filter(function(g) { return g.name === '🔰 选择节点'; })[0];
  if (!group) group = groups.filter(function(g) { return g.type === 'select' && /选择节点/.test(g.name); })[0];
  var extra = direct.map(function(d) { return 'DOMAIN-SUFFIX,' + d + ',DIRECT'; });
  // If the subscription changes group names, retain original AI routing rather than reference a missing group.
  if (group) extra = extra.concat(ai.map(function(d) { return 'DOMAIN-SUFFIX,' + d + ',' + group.name; }));
  if (group) extra = extra.concat(optional.map(function(d) { return (d === 'eligibility.apple' ? 'DOMAIN-SUFFIX,' : 'DOMAIN,') + d + ',' + group.name; }));
  var original = Array.isArray(config.rules) ? config.rules : [];
  config.rules = extra.concat(original.filter(function(r) { return extra.indexOf(r) === -1; }));
  return config;
}
