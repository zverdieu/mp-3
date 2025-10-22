import { StyledMain } from "./Home";


export default function Edu(){
    return(
        <StyledMain>
            <title>Education|Resume</title>
            <h1>Education</h1>
            <div>
                <h3><strong>High School Diploma | <em>Boston Latin School</em></strong></h3>
                <p className="year">4.21 GPA - <em>May 2022</em></p>
                <h4>Relevant Coursework:</h4>
                <ul>
                    <li>AP World History</li>
                    <li>AP Environmental Science</li>
                    <li>AP Computer Science Principles</li>
                    <li>AP Spanish</li>
                    <li>AP Computer Science Java</li>
                    <li>AP Calculus B.C.</li>
                    <li>AP U.S. Government</li>
                </ul>

            </div>
            <div>
                <h3><strong>B.A. in Computer Science | <em>Boston University</em></strong></h3>
                <p className="year">3.80 GPA - <em>May 2026</em></p>
                <h4>Relevant Coursework:</h4>
                <ul>
                    <li>Data Structures</li>
                    <li>Discrete Mathematics</li>
                    <li>Linear Algebra</li>
                    <li>Computer Systems</li>
                    <li>Probability in Computing</li>
                    <li>Algorithms</li>
                    <li>Distributed Systems</li>
                    <li>Artificial Intelligence</li>
                    <li>Full-Stack Development</li>
                </ul>
            </div>
        </StyledMain>

    );
}