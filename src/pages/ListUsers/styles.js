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

export const CardUsuario = styled.div` // Bota o C maiúsculo por boa prática
    background-color: #181f36;
    padding: 16px;
    border-radius: 10px;
    margin-bottom: 15px;
    width: 100%;
    max-width: 700px; // Para não ficar largo demais
    display: flex;
    justify-content: space-between; // Joga o texto de um lado e a lixeira do outro
    align-items: center;
    gap: 40px;
    padding-left: 20px;

    div {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }

    p {
        color: #fff;
        font-weight: 500;
    }

    span {
        color: #ccc;
        font-size: 14px;
    }
`;
export const TrashIcon = styled.img` // Precisa ser 'img' para aceitar o src
    width: 24px;
    height: 24px;
    cursor: pointer;
    background-color: transparent;
    border: none;

   
    &:hover {
    transform: scale(1.1);
    filter: brightness(1.2);
}
`;