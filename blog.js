(async function () {
  const list = document.getElementById('post-list');
  if (!list) return;

  const empty = document.querySelector('.blog-empty');

  try {
    const response = await fetch('blog/posts.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const posts = await response.json();
    if (!Array.isArray(posts) || posts.length === 0) return;

    const fragment = document.createDocumentFragment();

    for (const post of posts) {
      if (!post.title || !post.url) continue;

      const card = document.createElement('a');
      card.className = 'post-card';
      card.href = post.url;

      const time = document.createElement('time');
      time.className = 'post-date';
      time.dateTime = post.date ?? '';
      time.textContent = post.dateLabel ?? post.date ?? '';
      card.append(time);

      const title = document.createElement('h3');
      title.className = 'post-title';
      title.textContent = post.title;
      card.append(title);

      if (post.description) {
        const description = document.createElement('p');
        description.className = 'post-desc';
        description.textContent = post.description;
        card.append(description);
      }

      fragment.append(card);
    }

    list.append(fragment);
    list.hidden = false;
    empty?.remove();
  } catch {
    // Si el JSON no está disponible, se mantiene el estado vacío.
  }
})();
