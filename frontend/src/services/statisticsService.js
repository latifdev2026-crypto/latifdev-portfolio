import api from '../services/api';

const statisticsServices = {
    getPortfolioStatistics:async()=>{
        const response = await api.get('/statistics/portfolio');
        return response.data.data;
    }

}

export default statisticsServices;