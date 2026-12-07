import React, { useEffect, useState } from 'react'
import { getPopularMovies } from '../core/apiService';
import MovieCard from '../widgets/MovieCard';
import { Constants } from '../core/constants';
import {ArrowLeft, ArrowRight} from 'lucide-react'

function HomeScreen() {
    const [movies, setMovies] = useState([]);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [Pages, setPages] = useState(1);

    useEffect(() => {
        async function fetchMovies() {
            try {
                const data = await getPopularMovies(Pages);
                setMovies(data);
                setIsLoading(false);
            } catch (e) {
                console.error("Erreur :", e);
            }
        }
        fetchMovies();
    }, [Pages]);
    if (selectedMovie) {
        return (
            <div className='detail-screen'>
                <button onClick={() => setSelectedMovie(null)}>⬅ Retour</button>
                <img src={`${Constants.imageUrl}${selectedMovie.poster_path}`} alt={selectedMovie.title} />
                <h1>{selectedMovie.title}</h1>
                <p >⭐{selectedMovie.vote_average?.toFixed(1)}/10 . 📅 {selectedMovie.release_date || "Date inconnue"}</p>
                <h3>Synopsis : </h3>
                <p>
                    {selectedMovie.overview || "Acun résumé disponible pour ce film. "}
                </p>
            </div>
        )
    } else {
        return (
            <div>
                <header className='app-bar'> 🎬Film Populaires
                    <div className='pagedirection'>
                    <button className='buttondirection' onClick={() =>Pages>1&&setPages(Pages-1)}> <ArrowLeft/> </button>
                    <p>Pages {Pages}</p>
                    <button className='buttondirection' onClick={() => setPages(Pages+1)}> <ArrowRight/> </button></div>
                </header>

                {isLoading ? (
                    <p className='loader'>Chargement des films en cours...</p>
                ) : (
                    <div className="movies-grid">
                        {movies.map((movie) => <MovieCard key={movie.id} movie={movie} onSelect={setSelectedMovie} />)}
                    </div>
                )}
            </div>
        )
    }
}

export default HomeScreen