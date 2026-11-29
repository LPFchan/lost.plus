import { rng, stroke } from './ink.ts';

const AUTH_URL = 'https://auth.lost.plus';
const BASE_URL = 'https://lost.plus';

export type PrivacyLang = 'en' | 'ko';

interface PrivacySection {
  heading: string;
  paragraphs: readonly { html: string; md: string }[];
}

interface PrivacyDoc {
  title: string;
  pageTitle: string;
  description: string;
  signIn: string;
  otherLang: { label: string; href: string; lang: PrivacyLang };
  url: string;
  sections: readonly PrivacySection[];
}

const DOCS: Record<PrivacyLang, PrivacyDoc> = {
  en: {
    title: 'Privacy',
    pageTitle: 'Privacy · lost.plus',
    description: 'What lost.plus keeps, how it is used, how long it stays, and how to reach out.',
    signIn: 'Sign in',
    otherLang: { label: '한국어', href: '/privacy/ko', lang: 'ko' },
    url: `${BASE_URL}/privacy`,
    sections: [
      {
        heading: 'What lost.plus keeps',
        paragraphs: [
          {
            html: 'When you sign in to lost.plus (with Google, GitHub or a passkey), auth.lost.plus keeps your email address, display name, provider ID or passkey credential, and active sessions. Session cookies are stored only as hashes; it never sees or stores a Google or GitHub password. It also logs basic sign-in details (time, method, IP address, country, language, browser and OS family, and referrer) and counts of which lost.plus services your account visits.',
            md: 'When you sign in to lost.plus (with Google, GitHub or a passkey), auth.lost.plus keeps your email address, display name, provider ID or passkey credential, and active sessions. Session cookies are stored only as hashes; it never sees or stores a Google or GitHub password. It also logs basic sign-in details (time, method, IP address, country, language, browser and OS family, and referrer) and counts of which lost.plus services your account visits.',
          },
          {
            html: 'When you join a machine to fleet, lost.plus keeps its hostname, address, SSH user and public keys, your synced <code>~/.agents</code> files and skills, and machine tokens encrypted with AES-256-GCM.',
            md: 'When you join a machine to fleet, lost.plus keeps its hostname, address, SSH user and public keys, your synced `~/.agents` files and skills, and machine tokens encrypted with AES-256-GCM.',
          },
          {
            html: 'If you connect Google, Microsoft or iCloud for your agents, lost.plus keeps that account’s address and its refresh token or app-specific password encrypted with AES-256-GCM. Access tokens are fetched on demand and never stored, and your mail, calendar, contacts and files pass straight through without being saved. For Shares and Photos, your files and search indexes stay on your own machines; lost.plus only keeps share settings and relays connections.',
            md: 'If you connect Google, Microsoft or iCloud for your agents, lost.plus keeps that account’s address and its refresh token or app-specific password encrypted with AES-256-GCM. Access tokens are fetched on demand and never stored, and your mail, calendar, contacts and files pass straight through without being saved. For Shares and Photos, your files and search indexes stay on your own machines; lost.plus only keeps share settings and relays connections.',
          },
          {
            html: 'The lost.plus homepage and articles are static pages with no tracking scripts, third-party analytics or ad cookies.',
            md: 'The lost.plus homepage and articles are static pages with no tracking scripts, third-party analytics or ad cookies.',
          },
        ],
      },
      {
        heading: 'How it is used',
        paragraphs: [
          {
            html: 'Only to sign you in across lost.plus, keep your fleet setup in sync between your machines, and pass your agents’ requests to the accounts and machines you connected. Sign-in and usage logs are used only to run the services and debug problems.',
            md: 'Only to sign you in across lost.plus, keep your fleet setup in sync between your machines, and pass your agents’ requests to the accounts and machines you connected. Sign-in and usage logs are used only to run the services and debug problems.',
          },
          {
            html: 'Nothing is sold, shown in ads, used to train AI models or shared with anyone else beyond the infrastructure and services needed to run it: Cloudflare (Workers, D1, R2 and edge routing), Oracle Cloud (the homepage and Headscale network), and any external account you choose to connect (Google, GitHub, Microsoft or Apple).',
            md: 'Nothing is sold, shown in ads, used to train AI models or shared with anyone else beyond the infrastructure and services needed to run it: Cloudflare (Workers, D1, R2 and edge routing), Oracle Cloud (the homepage and Headscale network), and any external account you choose to connect (Google, GitHub, Microsoft or Apple).',
          },
        ],
      },
      {
        heading: 'How long',
        paragraphs: [
          {
            html: `Browser sessions, OAuth codes and short-lived tokens expire automatically. You can disconnect Google, Microsoft or iCloud anytime from the Integrations tab on <a href="${AUTH_URL}/#integrations">auth.lost.plus</a>, which deletes the stored credential right away (and revokes it at Google), and revoke machines, keys or sessions from your dashboard.`,
            md: `Browser sessions, OAuth codes and short-lived tokens expire automatically. You can disconnect Google, Microsoft or iCloud anytime from the Integrations tab on [auth.lost.plus](${AUTH_URL}/#integrations), which deletes the stored credential right away (and revokes it at Google), and revoke machines, keys or sessions from your dashboard.`,
          },
          {
            html: 'Your account, fleet files, sign-in logs and usage counts stay until your account is deleted. To delete your account and everything tied to it, reach out below; deletion removes your account, sessions, tokens, fleet files, connected grants and logs right away.',
            md: 'Your account, fleet files, sign-in logs and usage counts stay until your account is deleted. To delete your account and everything tied to it, reach out below; deletion removes your account, sessions, tokens, fleet files, connected grants and logs right away.',
          },
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          {
            html: 'For questions or requests about your data, email <a href="mailto:me@lost.plus">me@lost.plus</a>.',
            md: 'For questions or requests about your data, email [me@lost.plus](mailto:me@lost.plus).',
          },
        ],
      },
    ],
  },
  ko: {
    title: '개인정보',
    pageTitle: '개인정보 · lost.plus',
    description: 'lost.plus가 보관하는 정보, 쓰임새, 보관 기간, 그리고 문의 방법.',
    signIn: '로그인',
    otherLang: { label: 'English', href: '/privacy', lang: 'en' },
    url: `${BASE_URL}/privacy/ko`,
    sections: [
      {
        heading: 'lost.plus가 보관하는 정보',
        paragraphs: [
          {
            html: 'lost.plus에 로그인하면(Google, GitHub 또는 패스키) auth.lost.plus는 이메일 주소, 표시 이름, 로그인 제공자 ID 또는 패스키 인증 정보, 활성 세션을 보관합니다. 세션 쿠키는 해시 형태로만 저장되며, Google이나 GitHub 비밀번호는 보거나 저장하지 않습니다. 또한 기본 로그인 기록(시각, 로그인 방식, IP 주소, 국가, 언어, 브라우저·OS 계열, 유입 경로)과 계정이 어떤 lost.plus 서비스를 이용했는지 횟수를 기록합니다.',
            md: 'lost.plus에 로그인하면(Google, GitHub 또는 패스키) auth.lost.plus는 이메일 주소, 표시 이름, 로그인 제공자 ID 또는 패스키 인증 정보, 활성 세션을 보관합니다. 세션 쿠키는 해시 형태로만 저장되며, Google이나 GitHub 비밀번호는 보거나 저장하지 않습니다. 또한 기본 로그인 기록(시각, 로그인 방식, IP 주소, 국가, 언어, 브라우저·OS 계열, 유입 경로)과 계정이 어떤 lost.plus 서비스를 이용했는지 횟수를 기록합니다.',
          },
          {
            html: '기기를 fleet에 연결하면 해당 기기의 호스트 이름, 주소, SSH 사용자와 공개 키, 동기화되는 <code>~/.agents</code> 파일 및 스킬, 그리고 AES-256-GCM으로 암호화된 기기 토큰을 보관합니다.',
            md: '기기를 fleet에 연결하면 해당 기기의 호스트 이름, 주소, SSH 사용자와 공개 키, 동기화되는 `~/.agents` 파일 및 스킬, 그리고 AES-256-GCM으로 암호화된 기기 토큰을 보관합니다.',
          },
          {
            html: '에이전트가 사용할 수 있도록 Google, Microsoft 또는 iCloud를 연결하면, 해당 계정의 주소와 AES-256-GCM으로 암호화된 리프레시 토큰 또는 앱 전용 비밀번호를 보관합니다. 액세스 토큰은 요청할 때마다 발급받으며 저장하지 않고, 메일·캘린더·연락처·파일 내용은 저장 없이 그대로 전달됩니다. Shares와 Photos의 파일과 검색 인덱스는 사용자의 기기에 그대로 남으며, lost.plus는 공유 설정만 보관하고 연결을 중계합니다.',
            md: '에이전트가 사용할 수 있도록 Google, Microsoft 또는 iCloud를 연결하면, 해당 계정의 주소와 AES-256-GCM으로 암호화된 리프레시 토큰 또는 앱 전용 비밀번호를 보관합니다. 액세스 토큰은 요청할 때마다 발급받으며 저장하지 않고, 메일·캘린더·연락처·파일 내용은 저장 없이 그대로 전달됩니다. Shares와 Photos의 파일과 검색 인덱스는 사용자의 기기에 그대로 남으며, lost.plus는 공유 설정만 보관하고 연결을 중계합니다.',
          },
          {
            html: 'lost.plus 홈페이지와 글 페이지는 정적 페이지로, 추적 스크립트나 서드파티 분석 도구, 광고 쿠키를 쓰지 않습니다.',
            md: 'lost.plus 홈페이지와 글 페이지는 정적 페이지로, 추적 스크립트나 서드파티 분석 도구, 광고 쿠키를 쓰지 않습니다.',
          },
        ],
      },
      {
        heading: '어떻게 쓰이나요',
        paragraphs: [
          {
            html: 'lost.plus 전반의 로그인 유지, 여러 기기 사이의 fleet 설정 동기화, 연결한 계정과 기기로 에이전트 요청을 전달하는 데에만 사용합니다. 로그인과 이용 기록은 서비스 운영과 문제 해결 목적으로만 씁니다.',
            md: 'lost.plus 전반의 로그인 유지, 여러 기기 사이의 fleet 설정 동기화, 연결한 계정과 기기로 에이전트 요청을 전달하는 데에만 사용합니다. 로그인과 이용 기록은 서비스 운영과 문제 해결 목적으로만 씁니다.',
          },
          {
            html: '어떠한 정보도 판매하거나 광고에 쓰거나 AI 모델 학습에 사용하지 않으며, 운영에 필요한 인프라와 사용자가 직접 연결한 외부 서비스 외에는 공유하지 않습니다. 서비스는 Cloudflare(Workers, D1, R2 및 엣지 라우팅)와 Oracle Cloud(홈페이지 및 Headscale 네트워크)에서 운영되며, 연결을 선택한 외부 계정(Google, GitHub, Microsoft 또는 Apple)과 통신합니다.',
            md: '어떠한 정보도 판매하거나 광고에 쓰거나 AI 모델 학습에 사용하지 않으며, 운영에 필요한 인프라와 사용자가 직접 연결한 외부 서비스 외에는 공유하지 않습니다. 서비스는 Cloudflare(Workers, D1, R2 및 엣지 라우팅)와 Oracle Cloud(홈페이지 및 Headscale 네트워크)에서 운영되며, 연결을 선택한 외부 계정(Google, GitHub, Microsoft 또는 Apple)과 통신합니다.',
          },
        ],
      },
      {
        heading: '얼마나 보관하나요',
        paragraphs: [
          {
            html: `브라우저 세션, OAuth 코드, 단기 토큰은 자동으로 만료됩니다. Google, Microsoft, iCloud 연결은 <a href="${AUTH_URL}/#integrations">auth.lost.plus</a>의 Integrations 탭에서 언제든 해제할 수 있으며, 해제 즉시 저장된 자격 증명이 삭제됩니다(Google의 경우 토큰도 함께 폐기됩니다). 기기, 키, 세션도 대시보드에서 바로 철회할 수 있습니다.`,
            md: `브라우저 세션, OAuth 코드, 단기 토큰은 자동으로 만료됩니다. Google, Microsoft, iCloud 연결은 [auth.lost.plus](${AUTH_URL}/#integrations)의 Integrations 탭에서 언제든 해제할 수 있으며, 해제 즉시 저장된 자격 증명이 삭제됩니다(Google의 경우 토큰도 함께 폐기됩니다). 기기, 키, 세션도 대시보드에서 바로 철회할 수 있습니다.`,
          },
          {
            html: '계정과 fleet 파일, 로그인·이용 기록은 계정이 삭제될 때까지 유지됩니다. 계정과 연결된 모든 데이터를 삭제하려면 아래 이메일로 연락해 주세요. 삭제 시 계정, 세션, 토큰, fleet 파일, 외부 계정 연동 정보, 기록이 즉시 제거됩니다.',
            md: '계정과 fleet 파일, 로그인·이용 기록은 계정이 삭제될 때까지 유지됩니다. 계정과 연결된 모든 데이터를 삭제하려면 아래 이메일로 연락해 주세요. 삭제 시 계정, 세션, 토큰, fleet 파일, 외부 계정 연동 정보, 기록이 즉시 제거됩니다.',
          },
        ],
      },
      {
        heading: '문의',
        paragraphs: [
          {
            html: '개인정보 관련 문의나 삭제 요청은 <a href="mailto:me@lost.plus">me@lost.plus</a>로 메일을 보내 주세요.',
            md: '개인정보 관련 문의나 삭제 요청은 [me@lost.plus](mailto:me@lost.plus)로 메일을 보내 주세요.',
          },
        ],
      },
    ],
  },
};

function plusSvg(): string {
  const r = rng(3);
  const v = stroke(r, [0, -9], [0, 9], 0.5);
  const h = stroke(r, [-9, 0], [9, 0], 0.5);
  return `<svg class="plus" width="22" height="22" viewBox="-12 -12 24 24" aria-hidden="true"><path d="${v}" /><path d="${h}" /></svg>`;
}

export function renderPrivacyHtml(lang: PrivacyLang): string {
  const doc = DOCS[lang];
  const body = doc.sections
    .map(
      (s) => `      <section>
        <h2>${s.heading}</h2>
${s.paragraphs.map((p) => `        <p>${p.html}</p>`).join('\n')}
      </section>`,
    )
    .join('\n');

  return `<main class="privacy">
      <header class="top">
        <a class="brand" href="/">${plusSvg()}<span>lost.plus</span></a>
        <nav class="top-links" aria-label="Page actions">
          <a href="${doc.otherLang.href}" hreflang="${doc.otherLang.lang}" lang="${doc.otherLang.lang}">${doc.otherLang.label}</a>
          <a href="${AUTH_URL}">${doc.signIn}</a>
        </nav>
      </header>
      <h1>${doc.title}</h1>
${body}
    </main>`;
}

export function buildPrivacyMarkdown(lang: PrivacyLang): string {
  const doc = DOCS[lang];
  const body = doc.sections
    .map((s) => `## ${s.heading}\n\n${s.paragraphs.map((p) => p.md).join('\n\n')}`)
    .join('\n\n');

  return [
    '---',
    `title: ${JSON.stringify(doc.pageTitle)}`,
    `description: ${JSON.stringify(doc.description)}`,
    `lang: ${lang}`,
    `url: ${doc.url}`,
    '---',
    '',
    `# ${doc.title}`,
    '',
    body,
    '',
  ].join('\n');
}
