import { Link } from "react-router-dom";
import styled from "styled-components";

const StyledNav = styled.nav`
    background-color: #984447;
    width: 25%;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 40px;
    position: sticky;
    top: 0;

    ul {
            list-style: none;
            padding: 0;
            margin: 0;
            width: 85%;
            display: flex;
            flex-direction: column;
    }

    li {
        background-color: #add9f4;
        border: 2px solid black;
        border-radius: 8px;
        margin-bottom: 12px;
        padding: 12px 0;
        text-align: center;
    }

    a {
        color: black;
        text-decoration: none;
        font-weight: bold;
        display: block;
        width: 100%;
    }

    @media (max-width: 1000px) {
        width: 100%;
        height: auto;       /* height adapts to content */
        padding: 10px 0;

        ul {
            flex-direction: row;
            justify-content: center;
            flex-wrap: wrap;
            margin: 0 auto;
        }

        li {
            width: auto;
            margin: 5px 8px;
            padding: 10px 16px;
            border-radius: 6px;
        }
    }
`;


export default function Nav(){
    return(
        <StyledNav>
            <ul>
                <li><Link to={`/`}>Home</Link></li>
                <li><Link to={`/education`}>Education</Link></li>
                <li><Link to={`/references`}>References</Link></li>
                <li><Link to={`/development`}>Development</Link></li>
                <li><Link to={`/experience`}>Experience</Link></li>
                <li><Link to={`/projects`}>Projects</Link></li>
            </ul>
        </StyledNav>
    )
}