// Clash Mi JS override V3.0. Preserve subscription rules and proxy groups.
function main(config) {
  var direct = ['boc.cn','bankofchina.com','cbhb.com.cn','citicbank.com','ecitic.com','spdb.com.cn','spdb.com','citics.com','zts.com.cn','qlzq.com.cn','95516.com','unionpay.com','unionpayintl.com','qq.com','weixin.com','wechat.com','gtimg.com','qpic.cn','qlogo.cn','tenpay.com','servicewechat.com'];
  // China Broadnet (candidate service domains)
  direct = direct.concat(["10099.com.cn","cnbn.cn"]);
  // China Mobile (candidate service domains)
  direct = direct.concat(["10086.cn","chinamobile.com","cmcc.com.cn"]);
  // China Telecom (candidate service domains)
  direct = direct.concat(["189.cn","chinatelecom.com.cn","chinatelecom.cn","10000.gd.cn"]);
  // Traffic 12123 (candidate service domains)
  direct = direct.concat(["122.gov.cn","12123.gov.cn"]);
  // Ping An Auto (candidate service domains)
  direct = direct.concat(["pingan.com","pingan.com.cn","pingan.cn"]);
  // Taobao and Xianyu (candidate service domains)
  direct = direct.concat(["taobao.com","taobao.cn","tmall.com","alicdn.com","tbcdn.cn","goofish.com","alibabausercontent.com"]);
  // Dianping (candidate service domains)
  direct = direct.concat(["dianping.com","meituan.com","meituan.net","dpfile.com"]);
  // JD (candidate service domains)
  direct = direct.concat(["jd.com","jd.hk","360buy.com","360buyimg.com","jdcloud.com"]);
  // Pinduoduo (candidate service domains)
  direct = direct.concat(["pinduoduo.com","yangkeduo.com","pddpic.com","pddimg.com"]);
  // Douyin and Hongguo (candidate service domains)
  direct = direct.concat(["douyin.com","douyincdn.com","douyinpic.com","douyinvod.com","amemv.com","snssdk.com","iesdouyin.com","byteimg.com","bytedance.com","bytedance.net","bytecdn.cn","zijieapi.com","hongguo.com","hongguoduanju.com","fanqienovel.com","fanqiecdn.com"]);
  // NetEase Music (candidate service domains)
  direct = direct.concat(["music.163.com","music.126.net","netease.com","163.com","126.net"]);
  // Kuaishou (candidate service domains)
  direct = direct.concat(["kuaishou.com","gifshow.com","kwai.com","yximgs.com","ksapisrv.com","kwaicdn.com"]);
  // Alipay (candidate service domains)
  direct = direct.concat(["alipay.com","alipayobjects.com","alipay.com.cn","antgroup.com"]);
  // Quark (candidate service domains)
  direct = direct.concat(["quark.cn","quark.com.cn","uc.cn","ucweb.com","uczzd.cn"]);
  // Doubao (candidate service domains)
  direct = direct.concat(["doubao.com","volces.com","volcengine.com","byteplus.com"]);
  // Qwen (candidate service domains)
  direct = direct.concat(["qianwen.com","tongyi.com","tongyi.aliyun.com","qwen.ai","aliyuncs.com"]);
  // Amap (candidate service domains)
  direct = direct.concat(["amap.com","autonavi.com","amapauto.com"]);
  // Aima (candidate service domains)
  direct = direct.concat(["aimatech.com","aimabike.com"]);
  direct = direct.filter(function(d,i,a) { return a.indexOf(d) === i; });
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
