import { useI18n } from 'remix-i18n';

const FREE_DOMAINS = [
  'js.cool',
  'log.lu',
  'sh.gg',
  'css.fund',
  'kaiyuan.fund',
  'v0.chat',
  '憨憨.我爱你'
] as const;

export default function Index() {
  const i18n = useI18n();
  const { t } = i18n;

  return (
    <div className='flex justify-center flex-col'>
      <div className='alert alert-warning my-4'>
        <div>
          <h2 className='text-2xl font-bold'>{t('common.stopped')}</h2>
          <p className='mt-2 leading-7 break-normal'>
            {t('common.stopped_message')}
          </p>
          <p className='mt-2 leading-7 break-normal'>
            {t('common.existing_domains')}
          </p>
          <p className='mt-2 leading-7 break-normal'>
            {t('common.renewal_uncertain')}
          </p>
          <p className='mt-2 leading-7 break-normal'>{t('common.thanks')}</p>
        </div>
      </div>
      <button
        className='btn btn-disabled glass mb-4 w-full'
        type='button'
        disabled
        aria-disabled='true'>
        {t('common.login')}
      </button>
      <div>
        <h2 className='mt-4 text-2xl'>{t('common.available')}</h2>
        <ol className='list-disc list-inside my-4'>
          {FREE_DOMAINS.map((domain) => (
            <li key={domain}>{domain}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
