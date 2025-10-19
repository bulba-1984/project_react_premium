import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import products from './products';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';
import './App.css';

function App() {
  const firstName = 'Abderrahmane';

  return (
    <Container className="mt-5">
      <Row>
        {products.map(product => (
          <Col key={product.id} xs={12} sm={6} md={4}>
            <Card className="card-product">
              <Image image={product.image} name={product.name} />
              <Card.Body>
                <Name name={product.name} />
                <Price price={product.price} />
                <Description description={product.description} />
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="greeting">
        {firstName ? (
          <>
            Bonjour, <strong>{firstName}</strong> !
            <div>
              <img src="https://via.placeholder.com/100" alt="Profile" />
            </div>
          </>
        ) : (
          <p>Bonjour, là !</p>
        )}
      </div>
    </Container>
  );
}

export default App;
