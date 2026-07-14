import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";

function NavigationBar(){
    return(
       <Navbar bg="dark" variant="dark">
        <Container>
            <Navbar.Brand>Movie Gallery</Navbar.Brand>
            <Nav>
                <Nav.Link>Home</Nav.Link>
                <Nav.Link>Movies</Nav.Link>
                <Nav.Link>Contact</Nav.Link>
            </Nav>
        </Container>
       </Navbar>
    );
}
export default NavigationBar;