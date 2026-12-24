// Counts visits with GoatCounter (https://www.goatcounter.com), which uses no cookies. Loaded by every page.
// CODE is the first part of the GoatCounter address: 'example' for example.goatcounter.com. It is not a secret. Empty means nothing is counted.
{
  const CODE = 'getting-research-material-online';
  if (CODE) {
    window.goatcounter = { path: location.pathname.replace(/index\.html$/, '') };   // so / and /index.html count as one page
    const s = document.createElement('script');
    s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`;
    document.head.append(s);
  }
}
