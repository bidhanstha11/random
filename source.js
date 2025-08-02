class Honeytoon extends Source {
    constructor() {
      super();
      this.baseUrl = "https://honeytoon.com";
    }
  
    async getMangaList(page) {
      const url = `${this.baseUrl}/page/${page}`;
      const response = await fetch(url);
      const text = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(text, 'text/html');
  
      const mangaElements = [...doc.querySelectorAll('.list-comics .item')];
      return mangaElements.map(el => ({
        id: el.querySelector('a').href,
        title: el.querySelector('.name').textContent.trim(),
        cover: el.querySelector('img').src,
      }));
    }
  
    async getChapters(mangaId) {
      const response = await fetch(mangaId);
      const text = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(text, 'text/html');
  
      const chapters = [...doc.querySelectorAll('.chapter-list li a')];
      return chapters.map(ch => ({
        id: ch.href,
        title: ch.textContent.trim(),
        date: null
      }));
    }
  
    async getPages(chapterId) {
      const response = await fetch(chapterId);
      const text = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(text, 'text/html');
  
      const pageImages = [...doc.querySelectorAll('.reader-img img')];
      return pageImages.map(img => img.src);
    }
  }
  