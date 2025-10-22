import { StyledMain } from "./Home";
import styled from "styled-components";

const StyledTable = styled.table`
    width: 80%;
    margin: auto;

    th, td {
        border: 1px solid black;
        padding: 8px 10px;
    }
`;

export default function Refs(){
    return(
        <StyledMain>
            <title>References|Resume</title>
            <div>
                <h3 className="refs">Professional</h3>
                <StyledTable>
                    <tr>
                        <th>Name</th>
                        <th>Relationship</th>
                        <th>Contact</th>
                    </tr>
                    <tr>
                        <td>Maha Balasubramanian</td>
                        <td>Former Manager</td>
                        <td>mbalasubramanian@wayfair.com</td>
                    </tr>
                    <tr>
                        <td>Kevin Forsythe</td>
                        <td>Former Manager</td>
                        <td>kforsythe@wayfair.com</td>
                    </tr>
                    <tr>
                        <td>Matt Kearney</td>
                        <td>Coworker</td>
                        <td>mkearney@wayfair.com</td>
                    </tr>
                </StyledTable>
            </div>
            <div>
                <h3 className="refs">Personal</h3>
                <StyledTable>
                    <tr>
                        <th>Name</th>
                        <th>Relationship</th>
                        <th>Contact</th>
                    </tr>
                    <tr>
                        <td>Lange Verdieu</td>
                        <td>Father</td>
                        <td>lverdieu@gmail.com</td>
                    </tr>
                    <tr>
                        <td>Hyasmine Verdieu</td>
                        <td>Mother</td>
                        <td>hverdieu@gmail.com</td>
                    </tr>
                    <tr>
                        <td>Winston Wan</td>
                        <td>Mentor</td>
                        <td>wwan@gmail.com</td>
                    </tr>
                </StyledTable>
            </div>
        </StyledMain>
    );
}