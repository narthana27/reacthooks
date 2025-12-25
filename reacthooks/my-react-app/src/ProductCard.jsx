import styled from "styled-components";
import React from 'react';

function ProductCard(){
    const Card=styled.div`
background-color:green;
border-radius:10px;
padding:20px;
text-align:center;
box-shadow:0 2px 5px rgba(141, 247, 169, 0.1);
`;
const Title=styled.h3`
color:#333;
`;
    return(
        <Card>
            <Title>Product Name</Title>
            <p>$25.99</p>
        </Card>
    );
}
export default ProductCard;
