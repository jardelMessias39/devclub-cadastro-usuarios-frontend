
import styled from "styled-components";

export const Container = styled.div`

    background-color: #181f36;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    flex-direction: column;
    height: 100vh;
    padding: 20px;
`

export const Title = styled.h2`
color:#fff;
text-align: center;
font-size: 48px;
font-style: normal;
font-weight: 700;
line-height: normal;

`
export const Form = styled.form`
display:flex;
flex-direction: column;
align-items: center;
gap: 20px;
max-width: 500px;
`
export const ContainerInputs = styled.div`
display: flex;
gap: 20px;
`
export const Input = styled.input` 
border-radius: 10px;
border: 1px solid #d2dae2;
background-color: #fff;
padding: 12px 20px;
width: 100%;
font-size: 19px;
outline: none;
`
export const InputLabel = styled.label` 
color: #fff;
font-size: 12px;
font-weight: 500;
span {
    color: #fe7e5d;
    font-size: 15px;
    font-weight: bold;
}
`

