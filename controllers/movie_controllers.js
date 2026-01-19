const cache = require('../config/node-cache')
const tmdb = require('../config/tmdb')
const createMovie = require('../model/movie_model')

const searcMovie = async (req, res) => {
    const query = req.query.query
    if (!query) {
        return res.status(500).json({msg:"Query is requeired :"})
    }
    if (cache.has(query)){
        console.log('Data from cache')
        return res.status(200).json(cache.get(query))
    }
    try{
        const response = await tmdb.get(`/search/movie`,{
            params:{query}
        })
        const movieResult = response.data.results.map(createMovie)
        console.log(`data fect from tmb server`);
        cache.set(query, movieResult)
        return res.status(200).json(movieResult)
    }
    catch (error){
        console.log(error)
    }
}

module.exports = {searcMovie}