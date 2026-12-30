
const $ = id => document.getElementById(id);

$('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
$('nav').onclick = () => { $('nav').classList.remove('open'); $('menu').setAttribute('aria-expanded', false); };

if ($('finder')) {
$('finder').onsubmit = e => {
  e.preventDefault();
  $('portal').textContent = {
    state: 'Register on the Maharashtra CET Cell portal.',
    mcc: 'Register on the MCC portal.',
    both: 'Register separately on both the CET Cell and MCC portals.'
  }[$('seat').value];
};

}
if ($('list')) {
const docs = ['NEET score card and admit card', '10th and 12th mark sheets and certificates',
  'Domicile and nationality certificates', 'Caste, validity and non-creamy layer certificates (if applicable)',
  'EWS and migration certificates (if applicable)', 'Medical fitness certificate', 'Passport photos and Aadhaar card'];
$('list').innerHTML = docs.map(d => `<label><input type="checkbox">${d}</label>`).join('');
function update() {
  const n = $('list').querySelectorAll(':checked').length;
  $('bar').max = docs.length;
  $('bar').value = n;
  $('count').textContent = `${n} of ${docs.length} items ready`;
}
$('list').onchange = update;
update();

}
if ($('enquiry')) {
const rows = [['Parent name', 'Mobile', 'NEET score', 'Category', 'Interest']];
$('enquiry').onsubmit = e => {
  e.preventDefault();
  rows.push([...e.target.querySelectorAll('input, select')].map(el => el.value));
  $('sent').hidden = $('csv').hidden = false;
};
$('csv').onclick = () => {
  // prefix risky characters so spreadsheet apps do not run them as formulas
  const cell = v => '"' + v.replace(/^[=+@-]/, "'$&").replace(/"/g, '""') + '"';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(cell).join(',')).join('\n')], {type: 'text/csv'}));
  a.download = 'enquiries.csv';
  a.click();
};
const wanted = new URLSearchParams(location.search).get('service');
if (wanted) $('service').value = wanted;
}
document.querySelectorAll('[data-service]').forEach(b => b.onclick = () => {
  location.href = 'guidance.html?service=' + encodeURIComponent(b.dataset.service);
});
