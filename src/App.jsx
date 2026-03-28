import React, { useState } from 'react';
import initialUsers from './users.json';

export default function App() {
  const [users, setUsers] = useState(initialUsers);

  const [busca, setBusca] = useState("");

  const [usuarioLogado] = useState({
    nome: "Admin Teste",
    nivelAcesso: 1
  });

  const alterarNivel = (id, novoNivel) => {
    if (usuarioLogado.nivelAcesso !== 1) {
      alert("Acesso Negado: Apenas Nível 1 pode alterar permissões!");
      return;
    }

    const novosUsuarios = users.map(user => {
      if (user.id === id) {
  
        alert(`O nível do usuário ${user.nome} foi alterado para ${novoNivel}!`);
        return { ...user, nivelAcesso: parseInt(novoNivel) };
      }
      return user;
    });

    setUsers(novosUsuarios);
  };

  const usuariosFiltrados = users.filter(user => 
    user.nome.toLowerCase().includes(busca.toLowerCase()) ||
    user.cargo.toLowerCase().includes(busca.toLowerCase())
  );

  const getRowColor = (nivel) => {
    switch (nivel) {
      case 1: return '#ff3131'; 
      case 2: return '#07409b'; 
      case 3: return '#49e849';
      default: return 'transparent';
    }
  };

  const estiloTextoPreto = { color: '#000000' };
    

      <hr />

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', ...estiloTextoPreto }}>
      <h1>Sistema de Controle de Acesso</h1>
      <p>Logado como: <strong>{usuarioLogado.nome}</strong> (Nível: {usuarioLogado.nivelAcesso})</p>
      <hr />

      {/* 1. Campo de Input para Filtro */}
      <div style={{ marginBottom: '20px' }}>
        <label>Filtrar usuários: </label>
        <input 
          type="text" 
          placeholder="Digite um nome ou cargo..." 
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={{ padding: '8px', width: '300px', marginLeft: '10px' }}
        />
      </div>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>Nome</th>
            <th>Email</th>
            <th>Cargo</th>
            <th>Nível Atual</th>
            <th>Ações (Admin Only)</th>
          </tr>
        </thead>
        <tbody>
          {usuariosFiltrados.map(user => (
            // 2. Mudança de cor da linha (tr)
            <tr key={user.id} style={{ backgroundColor: getRowColor(user.nivelAcesso) }}>
              <td>{user.nome}</td>
              <td>{user.email}</td>
              <td>{user.cargo}</td>
              <td>
                <span style={{ fontWeight: 'bold' }}>
                  Nível {user.nivelAcesso}
                </span>
              </td>
              <td>
                <select
                  value={user.nivelAcesso}
                  disabled={usuarioLogado.nivelAcesso !== 1}
                  onChange={(e) => alterarNivel(user.id, e.target.value)}
                >
                  <option value="1">Nível 1 (Admin)</option>
                  <option value="2">Nível 2 (Editor)</option>
                  <option value="3">Nível 3 (Leitor)</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {usuariosFiltrados.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '20px' }}>Nenhum usuário encontrado.</p>
      )}
    </div>
  );
}