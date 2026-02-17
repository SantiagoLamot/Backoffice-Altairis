import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Nav, Navbar } from 'react-bootstrap';
import Link from 'next/link';
import type { AppProps } from 'next/app';
import { ErrorProvider } from '../context/ErrorContext'; // importa tu ErrorProvider

function MyApp({ Component, pageProps }: AppProps) {
    return (
        <ErrorProvider>
            <>
                <Navbar bg="dark" variant="dark" expand="lg">
                    <Container>
                        <Link href="/" passHref legacyBehavior>
                            <Navbar.Brand style={{ cursor: 'pointer' }}>
                                🏨 Backoffice Altairis
                            </Navbar.Brand>
                        </Link>

                        <Navbar.Toggle aria-controls="basic-navbar-nav" />
                        <Navbar.Collapse id="basic-navbar-nav">
                            <Nav className="me-auto">
                                <Link href="/hotels" passHref legacyBehavior>
                                    <Nav.Link>Hoteles</Nav.Link>
                                </Link>
                                <Link href="/rooms" passHref legacyBehavior>
                                    <Nav.Link>Habitaciones</Nav.Link>
                                </Link>
                                <Link href="/disponibilidades" passHref legacyBehavior>
                                    <Nav.Link>Disponibilidad</Nav.Link>
                                </Link>
                                <Link href="/reservations" passHref legacyBehavior>
                                    <Nav.Link>Reservas</Nav.Link>
                                </Link>
                            </Nav>
                        </Navbar.Collapse>
                    </Container>
                </Navbar>

                <Container className="mt-4">
                    <Component {...pageProps} />
                </Container>
            </>
        </ErrorProvider>
    );
}

export default MyApp;
