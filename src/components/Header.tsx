import styled from "styled-components"

const StyledHeader = styled.header`
    background-color: #476c9b;
    text-align: left;

    @media (max-width: 1000px){
        text-align: center;
    }
`

export default function Header(){
    return(
        <StyledHeader>
            <h1>Zach's Resume</h1>
            <p>A website showcasing Zach's accomplishments</p>
        </StyledHeader>
    )
}