import MovieCard from "./movieCard";

function MovieList(){

    return(

    <div className="d-flex gap-3 justify-content-center">

        <MovieCard
        title="Interstellar"
        description="A science fiction movie."
        image="Add image"
        />

        <MovieCard
        title="Avengers"
        description="Marvel superheros save the world."
        image="add"
        />

        <MovieCard
        title="Inception"
        description="A movie about dreams."
        image="add"
        />
    </div>
)
}

export default MovieList;