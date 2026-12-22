import styles from './tailwind.css';
import {
  json,
  redirect,
  type LinksFunction,
  type LoaderFunction,
  type MetaFunction
} from '@remix-run/cloudflare';
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration
} from '@remix-run/react';
import { ThemeProvider } from './components/use-theme';
import { useI18n } from 'remix-i18n';
import DetectLanguage from './components/detect-lang';
import Layout from './components/layout';
import { defaultLightTheme } from './themes';
import { i18nConfig } from './i18n';

export const meta: MetaFunction = () => {
  return [
    { title: 'Willin Wang Free Domains' },
    {
      name: 'description',
      content:
        '免费域名申请及管理服务已停止运行。已有域名仍可继续使用、不可修改，是否续费失效尚不确定。'
    },
    {
      name: 'keywords',
      content: ['Free Domains', 'Willin Wang'].join(', ')
    },
    { name: 'author', content: 'Willin Wang' }
  ];
};

export const links: LinksFunction = () => [
  { rel: 'stylesheet', href: styles },
  { rel: 'shortcut icon', href: '/favicon.ico', type: 'image/ico' },
  { rel: 'icon', href: '/favicon.png', type: 'image/png' }
];

export const loader: LoaderFunction = async ({ request, params }) => {
  if (params.lang && !i18nConfig.supportedLanguages.includes(params.lang)) {
    return redirect('/');
  }
  const url = new URL(request.url);
  if (url.pathname !== '/' && url.pathname.endsWith('/')) {
    throw redirect(request.url.slice(0, -1), {
      status: 308
    });
  }
  return json({});
};

export default function App() {
  const i18n = useI18n();

  return (
    <ThemeProvider specifiedTheme={defaultLightTheme}>
      <html lang={i18n.locale()} data-theme={defaultLightTheme}>
        <head>
          <meta charSet='utf-8' />
          <meta name='viewport' content='width=device-width,initial-scale=1' />
          <Meta />
          <Links />
        </head>
        <body>
          <Layout>
            <Outlet />
          </Layout>
          <ScrollRestoration />
          <Scripts />
          <LiveReload />
          <DetectLanguage />
        </body>
      </html>
    </ThemeProvider>
  );
}
