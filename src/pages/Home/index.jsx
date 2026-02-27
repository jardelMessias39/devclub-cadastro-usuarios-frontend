
import { useRef } from 'react'; //React
import {
  Title,
  Container,

  Form, ContainerInputs,
  Input,
  InputLabel
} from "./styles";

import api from '../../services/api';
import Button from '../../components/Button';
import TopBackground from '../../components/Background';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

function Home() {
  const { state } = useLocation(); // Aqui pegamos os dados enviados pela ListUsers
  const inputName = useRef(null);
  const inputAge = useRef(null);
  const inputEmail = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (state) {
      inputName.current.value = state.name;
      inputAge.current.value = state.age;
      inputEmail.current.value = state.email;
    }
  }, [state]);

  async function handleSave() {
    const userData = {
        name: inputName.current.value,
        age: parseInt(inputAge.current.value),
        email: inputEmail.current.value
    };

    try {
        if (state && state.id) {
            // Lógica de EDITAR
            await api.put(`/usuarios/${state.id}`, userData);
            alert("Cadastro alterado com sucesso! ✨");
        } else {
            // Lógica de CADASTRAR (sua função antiga)
            await api.post('/usuarios', userData);
            alert("Usuário cadastrado com sucesso! ✅");
        }

        // Limpa tudo e volta o foco
        inputName.current.value = "";
        inputAge.current.value = "";
        inputEmail.current.value = "";
        inputName.current.focus();

    } catch (err) {
     console.error(err)
        alert("Erro na operação. Verifique o servidor! ❌");
    }
}
  


  return (

    <Container>
      <TopBackground />

      <Form>
        <Title>Cadastrar Usuário</Title>
        <ContainerInputs>


          <div>
            <InputLabel htmlFor='name'>
              Nome<span>*</span>
            </InputLabel>
            <Input id='name' type='text' placeholder='Nome do usuário' ref={inputName} />
          </div>
          <div>
            <InputLabel htmlFor='name'>
              Idade<span>*</span>
            </InputLabel>
            <Input type='number' placeholder='Idade do usuário' ref={inputAge} />
          </div>

        </ContainerInputs>
        <div style={{ width: '100%' }}>
          <InputLabel htmlFor='email'>
            Email<span>*</span>
          </InputLabel>
          <Input id='email' type='email' placeholder='Email do usuário' ref={inputEmail} />
        </div>



       <Button type='button' onClick={handleSave} theme="primary">
    {state ? 'Salvar Alteração' : 'Cadastrar Usuário'}
      </Button>
      </Form>
      <Button type="button" onClick={() => navigate('/lista-de-usuarios')} >
        Listas de Usuários
      </Button>
    

    </Container>

  )

}

export default Home;
