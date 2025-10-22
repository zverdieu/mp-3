import { Link } from "react-router-dom";
import styled from "styled-components";

const StyledFooter = styled.footer`
    background-color: #476c9b;
    color: white;
    text-align: center;
    padding: 15px 10px;
    font-size: 0.9rem;
    border-top: 2px solid #333;
    
    a {
        color: white;
        text-decoration: underline;
        margin-left: 5px;
    }

    @media (max-width: 1000px) {
        font-size: 0.8rem;
        padding: 12px 5px;
    }
`;
export default function Footer(){
    return(
        <StyledFooter>
            <p>All rights reserved by Zacharie Verdieu <Link to={`/credits`}>Credits</Link> &#169;</p>
        </StyledFooter>
    )
}