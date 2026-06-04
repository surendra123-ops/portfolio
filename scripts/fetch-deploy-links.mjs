const repos = [
  'AI-Powered-Coursebook-Revision-Web-App',
  'Spotify-Unclaimed-Song-Finder',
  'E-Invoicing-Readiness-Gap-Analyzer',
  'Real-Time-Collaborative-To-Do-Board',
  'RealTimeChatAppUsingAI',
  'notes-app',
  'RealtimeChatApp',
  'ragapplication',
  'rag_with_langchain',
];
const user = 'surendra123-ops';

for (const r of repos) {
  let text = '';
  for (const branch of ['main', 'master']) {
    const res = await fetch(`https://raw.githubusercontent.com/${user}/${r}/${branch}/README.md`);
    if (res.ok) {
      text = await res.text();
      break;
    }
  }
  const urls = [...text.matchAll(/https?:\/\/[^\s)"'>]+/g)]
    .map((m) => m[0].replace(/[.,;:]+$/, ''))
    .filter(
      (u) =>
        !u.includes('img.shields') &&
        !u.includes('githubusercontent.com') &&
        !u.includes(`github.com/${user}`)
    );
  const deploy = urls.filter((u) =>
    /vercel|netlify|onrender|render\.com|railway|heroku|pages\.dev|streamlit|amazonaws|fly\.dev|surge|web\.app/i.test(u)
  );
  console.log(JSON.stringify({ repo: r, deploy: [...new Set(deploy)], urls: [...new Set(urls)].slice(0, 8) }));
}
