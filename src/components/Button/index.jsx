import { Button } from './styles';
import PropTypes from 'prop-types'; 
// Adicione as { children, ...props } aqui
function DefaultButton({ children, theme, ...props }){
    //spread operator para passar as props para o componente Button
    return (
        <Button {...props} theme={theme}>
            {children}
        </Button>
    )
}

DefaultButton.propTypes = {
    children: PropTypes.node.isRequired, // Garante que o children seja obrigatório e do tipo node (qualquer coisa que possa ser renderizada)
}

export default DefaultButton;