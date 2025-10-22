import headshot from "../../assets/headshot.jpg";
import styled from "styled-components";

const StyledImage = styled.img`
    max-width: 35%;
    display: block;
    margin: 20px auto;
`;

export const StyledMain = styled.main`
    flex: 1;
    width: 70%;
    margin: 0 auto;

    h1 {
        margin-bottom: 15px; 
        text-align: center;
    }

    div {
        text-align: left;
        margin: 0 20px 20px 20px;
    }

    div p {
        margin-bottom: 10px;
    }

    div h4 {
        margin-bottom: 10px;
    }

    h3.refs {
        text-align: center;
        margin-top: 20px;
        margin-bottom: 10px;
    }

    .year {
        font-style: italic;
        margin-bottom: 10px;
        color: #333;
    }

    .projects {
        display: inline;
        font-weight: 600;
        color: #333;
    }

    @media (max-width: 1000px) {
        width: 100%;

        h1 {
            text-align: center;
        }
    }
`;

export default function Home(){
    return(
        <StyledMain>
            <title>Home|Resume</title>
            <h1>Home</h1>
            <StyledImage src={headshot} alt="Zach"/>
            <p>
                My name is Zach, and I'm a senior studying computer science at Boston University. While I have experience with both front end and back end development, 
                I'm more interested in back end and am looking for related roles at companies located in Boston. I have worked at Wayfair as a software engineering intern for 
                the past two summers, where I learned a lot about the day-to-day life of a software engineer, and got experience planning, building, deploying, and managing
                my own web application.
            </p>
            
        </StyledMain>
    );
}