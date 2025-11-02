import { Navbar, Container, Form, FormControl, Button } from "react-bootstrap";
import { FaBars, FaUserCircle } from "react-icons/fa";
import "./Header.css";

const Header = ({ onToggleSidebar }) => {
  return (
    <Navbar bg="dark" variant="dark" fixed="top" className="header-navbar px-3">
      <Container
        fluid
        className="d-flex align-items-center justify-content-between"
      >
        <div className="d-flex align-items-center flex-grow-1">
          <img
            src="https://dummyimage.com/100x30/fff/000.png&text=LOREM+IPSUM"
            alt="Logo"
            height="38"
            className="me-3"
          />
          <Button
            variant="link"
            className="text-white me-3 p-0 border-0 btn-toggle-sidebar"
            onClick={onToggleSidebar}
          >
            <FaBars size={22} />
          </Button>
          <Form
            className="d-flex flex-grow-1 ms-4"
            style={{ maxWidth: "700px" }}
          >
            <button type="button" className="search-btn">
              <i className="bi bi-search"></i>
            </button>

            <FormControl
              type="search"
              placeholder="Search for Lorem Ipsum dolor sit amet"
              className="search-box"
            />
          </Form>
        </div>

        <FaUserCircle size={28} color="#fff" className="ms-3" />
      </Container>
    </Navbar>
  );
};

export default Header;
