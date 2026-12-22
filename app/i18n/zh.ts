import type { I18nDict } from 'remix-i18n';

export const dict: I18nDict = {
  common: {
    login: '申请 / 管理',
    stopped: '服务已停止',
    stopped_message:
      '由于运营成本原因，免费域名申请及管理服务已停止运行。申请与登录功能已关闭。',
    existing_domains: '已有的域名仍可继续使用，但不可修改。',
    renewal_uncertain: '目前无法确定这些域名是否会因放弃续费而失效。',
    thanks: '感谢您此前的关注与支持。',
    available: '曾经开放的域名后缀'
  }
};
