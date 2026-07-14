import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";


function MovieCard({title,description,image}){

    function watchMovie(){
        alert("watching" +title);
    }
    return(
        <Card  className="movie-card" style={{width:"18rem"}}>
         <Card.Img variant="top"  src={image}  />

         <Card.Body>
            <Card.Title>{title}</Card.Title>

            <Card.Text>
                {description}
            </Card.Text>
            <Button variant="danger" onClick={watchMovie}>
                Watch Now
            </Button>
         </Card.Body>
        </Card>
    )
}
export default MovieCard;