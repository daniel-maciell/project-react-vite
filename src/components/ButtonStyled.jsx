import styled from "styled-components"

const StyledButton = styled.button`
background-color: "${props => props.secondary ? "yellow" : "orange"};
color: #0000ff;
border: 10px;
`

export default function ButtonStyled({ secondary, text }) {
    return(
        <StyledButton secondary={secondary}>
            {text}
        </StyledButton>
    )
}