const postsData = [
  {
    image: 'assets/images/IMG_3268.JPG',
    categories: ['טכנולוגיה', 'ספורט'],
    title: 'כותרת הפוסט הראשונה',
    summary: 'זהו תקציר של הפוסט הראשון, כולל מידע קצר על התו תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על דע קצר ע תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשו ן, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכל זהו תקציר של הפוסט הראשון, כולל מידע קצר על התו תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על דע קצר ע תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשו ן, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, התוכן.',
    author: 'כמאקו',
    date: '03/03/2025'
  },
  {
    image: 'assets/images/IMG_3268.JPG',
    categories: ['פיזיקה', 'ספורט'],
    title: 'כותרת הפוסט השנייה',
    summary: 'זהו תקציר של הפוסט השני, כול תקציר של הפוסט הראשון, כולל מידע קצר על ה תקציר של הפוסט הראשון, כולל מידע קצר על התוכתוכל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/IMG_3308.JPG',
    categories: ['חינוך', 'ספורט'],
    title: 'כותרת הפוסט השלישית',
    summary: 'זהו תקציר של הפוסט השלישי, כולל מ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/IMG_4046.JPG',
    categories: ['עברית'],
    title: 'כותרת הפוסט הרביעית',
    summary: 'זהו תקציר של הפוסט הרביעית, כ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכולל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/IMG_3310.JPG',
    categories: ['טכנולוגיה', 'ספורט'],
    title: 'כותרת הפוסט הרביעית',
    summary: 'זהו תקציר של הפוסט הרביעית, כ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכולל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/IMG_4112.JPG',
    categories: ['לשון', 'חינוך גופני'],
    title: 'כותרת הפוסט הרביעית',
    summary: 'זהו תקציר של הפוסט הרביעית, כ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכולל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/IMG_3307.JPG',
    categories: [ 'ספורט'],
    title: 'כותרת הפוסט הרביעית',
    summary: 'זהו תקציר של הפוסט הרביעית, כ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכולל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '02/02/2020'
  },
  {
    image: 'assets/images/IMG_4101.JPG',
    categories: ['טכנולוגיה'],
    title: 'כותרת הפוסט הרביעית',
    summary: 'זהו תקציר של הפוסט הרביעית, כ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכולל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/IMG_4751.JPG',
    categories: ['התעמלות', ],
    title: 'כותרת הפוסט הרביעית',
    summary: 'זהו תקציר של הפוסט הרביעית, כ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכולל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/IMG_3292.JPG',
    categories: ['טכנולוגיה', 'עברית'],
    title: 'כותרת הפוסט הרביעית',
    summary: 'זהו תקציר של הפוסט הרביעית, כ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכולל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/קניון 4.jpg',
    categories: ['לשון', 'ספורט'],
    title: 'כותרת הפוסט הרביעית',
    summary: 'זהו תקציר של הפוסט הרביעית, כ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכולל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/קניון בשמורת טבע.jpg',
    categories: ['מדעים', 'ספורט'],
    title: 'כותרת הפוסט החמישית ותרת הפוסט החמישית',
    summary: 'זהו תקציר של הפוסט החמישי, תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ כולל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/קניון גלן.jpg',
    categories: ['טכנולוגיה', 'הסטוריה'],
    title: 'כותרת הפוסט השישית',
    summary: 'זהו תקציר של הפוסט השישי, כולל מ תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  },
  {
    image: 'assets/images/IMG_3267.JPG',
    categories: ['טכנולוגיה', 'ספורט','קטגוריה'],
    title: 'כותרת הפוסט השביעית',
    summary: 'זהו תקציר של הפוסט השבי תקציר של הפוסט הראשון, כולל מידע קצר על התוכ תקציר של הפוסט הראשון, כולל מידע קצר על התוכעי, כולל מידע קצר על התוכן.',
    author: 'כמאקו',
    date: '04/04/2026'
  }
  ];
const allCategories = [
  'טכנולוגיה', 'ספורט', 'מדעים', 'פיזיקה', 'לשון', 'עברית', 
  'חינוך', 'חינוך גופני', 'התעמלות', 'הסטוריה', 'פעילות', 'קטגוריה' ,'פעילות',
  'קטגוריה',
  'קטגוריה נוספת',
    'חינוך',
  'חינוך גופני',
  'התעמלות',
  'הסטוריה',
  'פעילות',
  'קטגוריה',
  'קטגוריה נוספת',
'חינוך גופני',
  'התעמלות',
  'הסטוריה',
  'פעילות',
  'קטגוריה',
  'קטגוריה נוספת',
];


const dynamicCategoriesWrapper = document.querySelector('.categories-inner');
const scrollContainer = document.querySelector('.categories-scroll-container');
const scrollBtn = document.querySelector('.scroll-arrow');
const searchToggle = document.querySelector('.search-btn');
const searchInput = document.getElementById('search-input');
const postList = document.getElementById('post-list');
const loadMoreBtn = document.getElementById('load-more-btn');
const allBtn = document.querySelector('[data-category="all"]');



function renderCategories() {
  dynamicCategoriesWrapper.innerHTML = '';
  const usedCategories = allCategories.filter(cat =>
    postsData.some(post => post.categories.includes(cat))
  );

  usedCategories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'category-btn';
    btn.dataset.category = cat;
    btn.textContent = cat;
    dynamicCategoriesWrapper.appendChild(btn);
  });

  addCategoryListeners();
  updateArrowVisibility();
}

function addCategoryListeners() {
  const buttons = document.querySelectorAll('.category-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.dataset.category;
      filterAndRenderPosts('', category === 'all' ? '' : category);
    });
  });
}

scrollBtn.addEventListener('click', () => {
  scrollContainer.scrollBy({ left: -200, behavior: 'smooth' });
});

function updateArrowVisibility() {
  if (scrollContainer.scrollWidth > scrollContainer.clientWidth) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }
}

function renderPosts(postsArray) {
  postList.innerHTML = '';

  if (postsArray.length === 0) {
    postList.innerHTML = '<p class="text-center w-100">לא נמצאו תוצאות לחיפוש שלך.</p>';
    loadMoreBtn.style.display = 'none';
    return;
  }

  postsArray.forEach(post => {
    const postHTML = `
      <div class="col">
        <div class="post-card">
          <div class="post-image" style="background-image: url('${post.image}');">
            <div class="category-container">
              ${post.categories.slice(0, 2).map(cat => `<div class="category-badge">${cat}</div>`).join('')}
            </div>
          </div>
          <div class="post-content">
            <div class="post-title">${post.title}</div>
            <div class="post-summary">${post.summary}</div>
            <div class="post-meta">
              <span class="author">${post.author}</span>
              <span class="date">${post.date}</span>
            </div>
          </div>
        </div>
      </div>
    `;
    postList.insertAdjacentHTML('beforeend', postHTML);
  });
}

function filterAndRenderPosts(searchTerm = '', category = '') {
  let filtered = postsData.filter(post => {
    const matchesCategory = category === '' || post.categories.includes(category);
        const matchesSearch = searchTerm === '' ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.categories.some(cat => cat.toLowerCase().includes(searchTerm.toLowerCase())); 
      
    return matchesCategory && matchesSearch;
  });
  filtered.sort((a, b) => new Date(b.date.split('/').reverse().join('-')) - new Date(a.date.split('/').reverse().join('-')));
  
  renderPosts(filtered);
  initLoadMore(); 
}

function initLoadMore() {
  const posts = postList.children;
  let visiblePosts = 9;
  const increment = 3;

  function updateVisibility() {
    for (let i = 0; i < posts.length; i++) {
      posts[i].style.display = i < visiblePosts ? 'block' : 'none';
    }
    loadMoreBtn.style.display = visiblePosts < posts.length ? 'block' : 'none';
  }

  loadMoreBtn.onclick = () => {
    const oldVisibleCount = visiblePosts;
    visiblePosts += increment;
    updateVisibility();

    if (posts[oldVisibleCount]) {
      posts[oldVisibleCount].scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  };

  updateVisibility();
}
searchToggle.addEventListener('click', () => {
  const isHidden = searchInput.style.display === 'none' || searchInput.style.display === '';
  searchInput.style.display = isHidden ? 'block' : 'none';
  if (isHidden) searchInput.focus();
});

searchInput.addEventListener('input', () => {
  filterAndRenderPosts(searchInput.value, '');
});
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    searchInput.style.display = 'none';
  }
});
const contactForm = document.getElementById('contact-form');
const successMsg = document.getElementById('success-message');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value,
        pageUrl: window.location.href,
        subject: "פניה מאתר עמלנט + צור קשר"
    };
    console.log("נתונים שנאספו:", formData);
    contactForm.style.display = 'none';
    successMsg.style.display = 'block';
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

renderCategories();
filterAndRenderPosts();
window.addEventListener('resize', updateArrowVisibility);

