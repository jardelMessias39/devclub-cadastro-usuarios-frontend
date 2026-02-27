import { TopBackground } from './styles';
// 1. Importe a imagem da sua pasta assets (verifique se o caminho está certo)
import UsersImage from '../../assets/users.png'; 

function BackgroundImage({ children }) {
    return (
        <TopBackground>
            {/* 2. Coloque o src={UsersImage} e não precisa de <img></img>, pode ser apenas <img /> */}
            <img src={UsersImage} alt="Imagem de usuários" />
            {children}
        </TopBackground>
    )
}

export default BackgroundImage;