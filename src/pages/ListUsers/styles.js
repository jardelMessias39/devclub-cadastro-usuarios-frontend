import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start; // Muda para o topo para a lista crescer para baixo
    min-height: 100vh; // min-height em vez de height para não cortar o fundo
    background-color: #181f36; // Cor escura de fundo padrão
    padding: 20px;
`;
export const Title = styled.h2`

    color: #fff;
    text-align: center;
    font-size: 48px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    margin-top: 20px;
`;
export const ContainerUsers = styled.div`
display: grid;
grid-template-columns: 1fr 1fr;
gap: 20px;
margin: 40px 0;

@media (max-width: 750px){
    grid-template-columns: 1fr; // Muda para uma coluna em telas menores
}
`

export const CardUsuario = styled.div` // Bota o C maiúsculo por boa prática
    background-color: #181f36;
    padding: 16px;
    border-radius: 32px;
    margin-bottom: 15px;
    width: 100%;
    max-width: 400px; // Para não ficar largo demais
    display: flex;
    justify-content: space-between; // Joga o texto de um lado e a lixeira do outro
    align-items: center;
    gap: 20px;
    

    h3 {
        color: #fff;
        font-size: 24px;
        margin-bottom: 3px;
        text-transform: capitalize; // Deixa a primeira letra maiúscula
    }

    

    p {
        color: #fff;
        font-weight: 500;
        font-size: 14px;
    }

    span {
        color: #ccc;
        font-size: 14px;
    }
`;
export const TrashIcon = styled.img` // Precisa ser 'img' para aceitar o src
   
    cursor: pointer;
    background-color: transparent;
    border: none;
    padding-left: 20px;

   
    &:hover {
    transform: scale(1.1);
    filter: brightness(1.2);
}
&:active {
    opacity: 0.5;
}
`;
export const AvatarUser = styled.img`
    
    height: 80px;
    
`
