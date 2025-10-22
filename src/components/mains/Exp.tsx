import { StyledMain } from "./Home";

export default function Exp(){
    return(
        <StyledMain>
            <h1>Professional Experience</h1>
            <div>
                <h3>Wayfair</h3>
                <h4>Software Engineering Internship | June-August 2024 & 2025</h4>
                <p>As a member of Wayfair's pricing team I...</p>
                <ul>
                    <li>
                        <p>
                            Redesigned Wayfair's product management API by implementing a cache-backed endpoint, streamlining data retrieval and reducing process runtime.
                        </p>
                    </li>
                    <li>
                        <p>
                            Created a reusable C# script to efficiently insert new rows of data into designated tables across Wayfair's SQL and Google BigQuery databases.
                        </p>
                    </li>
                    <li>
                        <p>
                            Took part in Wayfair's Intern Innovation Project, collaborating with interns across various departments to propose AI-based solutions for enhancing operational efficiency
                        </p>
                    </li>
                    <li>
                        <p>
                            Developed a reactive API replay service on a serverless platform (Google Cloud Functions) to automate regression testing and validate API changes with historical production traffic.
                        </p>
                    </li>
                </ul>
            </div>
            <div>
                <h3>Boston University Marsh Chapel</h3>
                <h4>Office Assistant | 2022-Present</h4>
                <p>As an office assistant I...</p>
                <ul>
                    <li>
                        <p>
                            Oversee receptionist duties, including handling incoming calls, managing visitor needs, and ensuring careful file organization.
                        </p>
                    </li>
                    <li>
                        <p>
                            Orchestrate and coordinate a variety of community building events for 30-50 attendees, such as small concerts and outreach opportunities.
                        </p>
                    </li>
                    <li>
                        <p>
                            Prepare and distribute meals to over 50 guests during community dinners, where anyone and everyone is welcome to join us for a free meal.
                        </p>
                    </li>
                </ul>
            </div>
        </StyledMain>
    );
}