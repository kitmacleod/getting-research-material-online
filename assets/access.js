// Small accessibility fixes that Quarto does not make itself.
// On phones, tables are shown as stacked rows, so each cell needs its column name. The roles keep them tables for screen readers.
for (const table of document.querySelectorAll('main table.table')) {
  const names = [...table.querySelectorAll('thead th')].map(th => th.textContent.trim());
  table.setAttribute('role', 'table');
  table.querySelectorAll('thead, tbody').forEach(e => e.setAttribute('role', 'rowgroup'));
  table.querySelectorAll('tr').forEach(e => e.setAttribute('role', 'row'));
  table.querySelectorAll('thead th').forEach(e => { e.setAttribute('role', 'columnheader'); e.scope = 'col'; });
  table.querySelectorAll('tbody tr').forEach(tr => [...tr.cells].forEach((td, i) => { td.setAttribute('role', 'cell'); td.dataset.label = names[i]; }));
}
// Quarto rewrites the home page's skip link as a full web address. Keep it as a link within the page.
window.addEventListener('load', () => {
  document.querySelector('#quarto-skip-link')?.setAttribute('href', '#quarto-document-content');
});
