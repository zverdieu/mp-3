import Calculator from "../calculator/Calculator";
import { StyledMain } from "./Home"

export default function Projects(){
    return(
        <>
            <StyledMain>
                <h1>Projects</h1>

                <div>
                    <h3 className="projects">Connect 4 | </h3>
                    <h4 className="projects">Python</h4>
                    <ul>
                        <li>
                            <p>
                                Designed a program allowing either two players or one player and an AI player to play Connect 4; implemented recursion to accurately calculate the best move for the AI player to make at any given time.
                            </p>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="projects">Script Analyzer | </h3>
                    <h4 className="projects">Python</h4>
                    <ul>
                        <li>
                            <p>
                                Furthered understanding of dictionaries and deployed them along with recursion to create a program to compare a sample script with any given script and determine the level of similarity between the two.
                            </p>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="projects">Request Replay Application | </h3>
                    <h4 className="projects">Java</h4>
                    <ul>
                        <li>
                            <p>
                                Developed a Spring-based application to replay logged HTTP requests to designated endpoints of a long-running service, deployed as a Google Cloud Function.
                            </p>
                        </li>
                    </ul>
                </div>
            <Calculator />
            </StyledMain>
            
        </>
    )
}