import { getImagesByQuery } from './js/pixabay-api';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions';

let searchQuery = '';
let page = 1;

const gallery = document.querySelector('.gallery');
const loadMoreBtn = document.querySelector('.btn-load-more');
const form = document.querySelector('.form');

// Новий пошук
form.addEventListener('submit', event => {
  event.preventDefault();

  searchQuery = form.elements['search-text'].value.trim();

  if (searchQuery === '') {
    return;
  }

  page = 1;
  clearGallery();
  loadImages();
});

// наступна сторінка
loadMoreBtn.addEventListener('click', onBtnLoadMoreClick);

async function onBtnLoadMoreClick() {
  page += 1;

  const result = await loadImages();

  if (result === false || result === null) {
    page -= 1;

    if (result === false) {
      showLoadMoreButton();
    }

    return;
  }

  ScrollAfterClickLoadMore();
}

// загальна функція
const loadImages = async () => {
  showLoader();
  hideLoadMoreButton();

  try {
    const data = await getImagesByQuery(searchQuery, page);

    if (data.hits.length === 0) {
      iziToast.error({
        message:
          'Sorry, there are no images matching your search query. Please try again!',
      });
      return null;
    }

    createGallery(data.hits);

    const loadedImages = page * 15;

    if (loadedImages < data.totalHits) {
      showLoadMoreButton();
    } else {
      hideLoadMoreButton();

      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
      });
    }

    return true;
  } catch (error) {
    iziToast.error({
      message: 'Something went wrong. Please try again.',
    });

    return false;
  } finally {
    hideLoader();
  }
};

// прокрутка
function ScrollAfterClickLoadMore() {
  const item = document.querySelector('.gallery-item');

  if (!item) {
    return;
  }

  const itemHeight = item.getBoundingClientRect().height;

  window.scrollBy({
    top: itemHeight * 2,
    behavior: 'smooth',
  });
}
