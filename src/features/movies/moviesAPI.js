
import axios from 'axios'


const BASE_URL = 'https://api.themoviedb.org/3'


const API_KEY = '4e621eb7dac48a3d5f4fed24bf6cc945'


export const fetchTrendingMovies = async (page = 1) => {
  try {
    const response = await axios.get(`${BASE_URL}/trending/movie/week`, {
      params: {
        api_key: API_KEY, 
        page,             
      },
    })
    console.log('API Response Status:', response.status);
    return response.data 
  } catch (error) {
   console.error('API Error Details:', {
  message: error.message,
  response: error.response?.data,
  status: error.response?.status,
});
throw new Error(
  error.response?.data?.status_message || 
  error.message || 
  'Failed to fetch trending movies'
);
  }
}

export const fetchNewMovies = async (page = 1) => {
  try {
    const response = await axios.get(`${BASE_URL}/new/movie/week`, {
      params: {
        api_key: API_KEY, 
        page,             
      },
    })
    console.log('API Response Status:', response.status);
    return response.data 
  } catch (error) {
   console.error('API Error Details:', {
  message: error.message,
  response: error.response?.data,
  status: error.response?.status,
});
throw new Error(
  error.response?.data?.status_message || 
  error.message || 
  'Failed to fetch new  movies'
);
  }
}
