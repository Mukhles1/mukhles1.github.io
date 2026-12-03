const search = document.getElementById('search');
search.addEventListener('input', () => {
  document.querySelectorAll('.card').forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(search.value.toLowerCase()) ? '' : 'none';
  });
});
