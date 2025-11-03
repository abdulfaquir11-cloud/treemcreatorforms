window.addEventListener('DOMContentLoaded', () => {

  const webAppUrl = 'https://script.google.com/macros/s/AKfycbyX_6KGZuO8suPkguepmDfPzf9tjOyOnCSn_jLkXcuhP7ny6VlghE8bTT-n_zGxt7_Z/exec';

  function getParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
  }

  const id = getParam('id');

  const finalUrl = id ? `${webAppUrl}?id=${id}` : webAppUrl;

  const iframe = document.getElementById('treemFrame');
  iframe.src = finalUrl;
});
