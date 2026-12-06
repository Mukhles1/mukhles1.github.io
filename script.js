function searchSite() {
  // د لټون بکس متن اخیستل
  let input = document.getElementById('searchInput').value.toLowerCase();
  
  // د ټولو کتابونو یا مقالو کارتونه راټولول
  let cards = document.getElementsByClassName('book-card');
  let found = false;

  for (let i = 0; i < cards.length; i++) {
    let text = cards[i].innerText.toLowerCase();
    
    // که د لټون کلمه په کارت کې وه، ښکاره یې کړه، که نه پټه یې کړه
    if (text.includes(input)) {
      cards[i].style.display = "block";
      found = true;
    } else {
      cards[i].style.display = "none";
    }
  }

  // که هېڅ شی ونه موندل شو، پیغام وښیه
  let noResultMsg = document.getElementById('noResult');
  if (!found) {
    if (!noResultMsg) {
      let msg = document.createElement('p');
      msg.id = 'noResult';
      msg.style.color = '#d9534f';
      msg.style.fontWeight = 'bold';
      msg.innerText = 'بښنه غواړو، ستاسو د لټون مطابق کوم کتاب یا مقاله ونه موندل شوه.';
      document.querySelector('.container').appendChild(msg);
    }
  } else {
    if (noResultMsg) {
      noResultMsg.remove();
    }
  }
}

// کله چې کاروونکی د کیبورډ Enter تڼۍ ووهي، لټون دې کار وکړي
document.getElementById('searchInput').addEventListener('keyup', function(event) {
  searchSite();
});
