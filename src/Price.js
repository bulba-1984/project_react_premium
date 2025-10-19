import React from 'react';
import { Badge } from 'react-bootstrap';
function Price({ price }) { return <h6 className="text-center"><Badge bg="primary">Prix: ${price}</Badge></h6>; }
export default Price;
