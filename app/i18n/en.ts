import type { I18nDict } from 'remix-i18n';

export const dict: I18nDict = {
  common: {
    login: 'Apply / Manage',
    stopped: 'Service Discontinued',
    stopped_message:
      'Due to operating costs, the free domain application and management service has been shut down. Applications and login are no longer available.',
    existing_domains:
      'Existing domains can continue to be used, but cannot be modified.',
    renewal_uncertain:
      'It is currently uncertain whether these domains will expire if renewal is discontinued.',
    thanks: 'Thank you for your support.',
    available: 'Previously Available Domains'
  }
};
