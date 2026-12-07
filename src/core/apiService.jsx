import { Constants } from "./constants";

export async function getPopularMovies(Page=1) {
    const response = await fetch(
        `${Constants.baseUrl}/movie/popular?api_key=${Constants.apiKey}&page=${Page}`
    );
    if(!response.ok){
        throw new Error("Erreur de chargement des films");
    }
    
    const data =await response.json();
    return data.results;
}