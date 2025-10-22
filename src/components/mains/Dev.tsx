import styled from "styled-components";
import { StyledMain } from "./Home";

const SectionHeading = styled.h3`
  margin-bottom: 10px;
`;

const StyledList = styled.ul`
  list-style: disc;
  margin-left: 20px;

  li {
    margin-bottom: 15px;

    p {
      margin: 0;
    }
  }
`;

export default function Dev(){
    return(
        <StyledMain>
            <h1>Professional Development</h1>
            <div>
                <SectionHeading>Hack.Diversity</SectionHeading>
                <StyledList>
                    <li>
                        <p>
                            Hack.Diversity is a fellowship exclusively for young people of color in Boston. This organization provides a space for people with 
                            different technical skills and interests to interact with people who look like these fields. Since the tech industry is hard to get into, 
                            especially for people of color, the community built by Hack.Diversity is something that can be relied on long after the fellowship has ended.  
                        </p>
                    </li>
                    <li>
                        <p>
                            I worked with a group of Computer Science fellows to create a full-stack <strong>CRUD</strong> (Create - Read - Update - Delete) application for 
                            doctors to use to manage information about their patients. Through this application, users are able to create, update, and delete records corresponding
                                to each of their patients.
                        </p>
                    </li>
                </StyledList>
            </div>
            <div>
                <SectionHeading>National Society of Black Engineers</SectionHeading>
                <StyledList>
                    <li>
                        <p>
                            The National Society of Black Engineers, or <em>NSBE</em> for short, is a nationally recognized student-led organization that brings black people from 
                            schools across the country together to promote academic excellence and strong community building.
                        </p>
                    </li>
                    <li>
                        <p>
                            I have been able to attend two of NSBE's national conferences, one in Atlanta and one in Chicago. There I participated in professional development 
                            workshops, including resume building and interview preparation seminars, and numerous networking events where I met people from different schools who 
                            share similar interests as myself. The main event of these conferences is a massive three-day-long career fair, where some of the most notorious tech companies
                            from accross the country offer jobs specifically to NSBE members.
                        </p>
                    </li>
                </StyledList>
            </div>
            
        </StyledMain>
    );
}