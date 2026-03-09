import React from 'react';
import './Estilo.css';

// --- Sub-componentes ---
const CampoTexto = ({ dica }) => (
  <input type="text" placeholder={dica} className="input-custom" />
);

const CampoSenha = ({ dica }) => (
  <input type="password" placeholder={dica} className="input-custom" />
);

const BotaoAcao = ({ nome, cor, clicar }) => (
  <button 
    onClick={clicar} 
    className="btn-custom" 
    style={{ backgroundColor: cor }}
  >
    {nome}
  </button>
);

// --- Componente Principal ---
export default function App() {
  const avisarEnvio = () => alert("Dados enviados!");
  const avisarCancelamento = () => alert("Envio cancelado!");

  return (
    <div className="tela-toda">
      <form className="caixa-formulario" onSubmit={(e) => e.preventDefault()}>
        <h2>Cadastro Formulário</h2>
        
        <CampoTexto dica="Nome" />
        <CampoTexto dica="Sobrenome" />
        <CampoTexto dica="E-mail" />
        <CampoSenha dica="Senha" />

        <div className="area-botoes">
          <BotaoAcao nome="Enviar" cor="#2ecc71" clicar={avisarEnvio} />
          <BotaoAcao nome="Cancelar" cor="#e74c3c" clicar={avisarCancelamento} />
        </div>
      </form>
    </div>
  );
}