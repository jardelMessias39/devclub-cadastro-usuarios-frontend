
import styled from "styled-components";


export const Button = styled.button`  
border:${(props) => (props.theme === 'primary' ? 'none' : '1px solid #0000ff')};
border-radius: 30px;
background: ${props =>
        props.theme === 'primary'
            ? ' linear-gradient(180deg, #Fe7E5D 0%, #ef4f45 100%)'
            : '#ffffff'};
color: ${props => 
    props.theme === 'primary' 
      ? '#fff' 
      : '#0000ff' // AZUL para o botão de lista
  };
padding: 16px 32px;
font-size: 18px;
font-weight: 500;
cursor: pointer;
transition: background 0.3s ease;
width: fit-content;
&:hover {
    opacity: 0.8;
    background: ${props => props.theme === 'primary' ? '' : '#f0f0f0'}; /* Um cinza bem clarinho no hover */
  }
&:active {
    opacity: ${props => (props.theme === 'primary' ? 0.7 : 0.5)};
}

`
