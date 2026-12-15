function main(config) {
  config.rules = ['DOMAIN-SUFFIX,weixin.com,DIRECT'].concat(config.rules || []);
  return config;
}
