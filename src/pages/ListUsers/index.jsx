import { useState, useEffect } from 'react'; // Importar os hooks
import { useNavigate } from 'react-router-dom';
import api from '../../services/api'; // Importar a instância do axios configurada
import Button from '../../components/Button';
import BackgroundImage from '../../components/Background';
import { Container, CardUsuario, TrashIcon, AvatarUser, ContainerUsers,Title } from './styles'; // Importe os estilos que você criou para a Listagem de Usuários
import Trash from '../../assets/trash.svg';



function ListUsers() {
    const [usuarios, setUsuarios] = useState([]); // 1. Criar o estado
    const navigate = useNavigate();

    // 2. Função para buscar os usuários no seu Backend
    useEffect(() => {
        async function getUsuarios() {
    const { data } = await api.get('/usuarios');
    
    // Ordenando os dados antes de colocar no estado
    const sortedUsers = data.sort((a, b) => {
      return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
    });

    setUsuarios([...sortedUsers]);
}
        getUsuarios();
    }, []); // O [] vazio faz carregar assim que a página abre

    async function deleteUser(id) {
    await api.delete(`/usuarios/${id}`);
    
    // Filtra a lista para o usuário sumir da tela na hora!
    const updatedUsers = usuarios.filter(user => user.id !== id);
    setUsuarios(updatedUsers);
    
}
function handleEdit(user) {
    // Passamos os dados do usuário através do estado da navegação
    navigate('/', { state: user });
}


    return (
        <Container> 
            {/* O ideal aqui seria usar o seu <Container> */}
            <BackgroundImage />
            <Title>Listagem de Usuários</Title>
            <ContainerUsers>
            {/* 3. O MAP corrigido */}
           {usuarios.map((user) => (
    <CardUsuario key={user.id}>
        <AvatarUser src= {`https://avatar.iran.liara.run/public?username=${user.id}`}/>
        <div>
            <h3> {user.name}</h3>
            <p>Idade: {user.age}</p>
            <p>Email: {user.email}</p>
        </div>
       <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => handleEdit(user)}>✏️</button> {/* Ícone de editar */}
            <TrashIcon src={Trash} onClick={() => deleteUser(user.id)} alt='icone-lixo'/>
        </div>
    </CardUsuario>
    
))}
</ContainerUsers>
            

             {/* Botão para voltar para a Home */}
            <Button onClick={() => navigate('/')}>Voltar</Button>
        </Container>
    );
}

export default ListUsers;