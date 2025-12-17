import api from 'axios';
import config from '../config';

const axios = api.create({
    baseURL: config.BACKEND_URL,
    headers: { "Content-Type": 'application/json' }
});

export default axios;