import { Route, Routes } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import Nav from "./Nav";
import Home from "./mains/Home";
import Refs from "./mains/Refs";
import Edu from "./mains/Edu";
import Dev from "./mains/Dev";
import Exp from "./mains/Exp";
import Projects from "./mains/Projects";
import styled from "styled-components";

const PageWrapper = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: #add9f4;

`;

const Container = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    flex: 1; /* grow to fill available vertical space */
    @media (max-width: 1000px){
        flex-direction: column;
    }
`;
const StyledBody = styled.body`
    font-family: Georgia, 'Times New Roman', Times;
`;

export default function Root(){
    return(
        // routing schema
        <>
            <StyledBody>
                <PageWrapper>
                    <Header/>
                    <Container>
                        <Nav/>
                        <Routes>
                            <Route path={`/`} element={<Home/>}/>
                            <Route path={`/education`} element={<Edu/>}/>
                            <Route path={`/references`} element={<Refs/>}/>
                            <Route path={`/development`} element={<Dev/>}/>
                            <Route path={`/experience`} element={<Exp/>}/>
                            <Route path={`/projects`} element={<Projects/>}/>
                            <Route path={`/credits`} element={<Home/>}/>
                        </Routes>
                    </Container>
                    <Footer/>
                </PageWrapper>
            </StyledBody>
        </>
    )
}