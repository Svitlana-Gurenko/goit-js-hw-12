import axios from 'axios';

axios.defaults.baseURL = 'https://pixabay.com';
export const getImagesByQuery = async (query, page) => {
  const response = await axios.get('/api', {
    params: {
      key: '59005833-4c397bf244d517fefba5baa65',
      q: query,
      page: page,
      per_page: 15,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
    },
  });

  return response.data;
};
