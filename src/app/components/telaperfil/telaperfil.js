"use client";
import { useState } from "react";
import Modal from "../modal/modal";
import { useRouter } from "next/navigation";
import { useRef } from "react";
export default function Telaperfil() {
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [confirmModal, setConfirmModal] = useState(false);
   const [logoutModal, setLogoutModal] = useState(false);
   const router = useRouter();
   const [fotoPerfil, setFotoPerfil] = useState(null);
   const fileInputRef = useRef(null);
  

   
  
const [lojista, setLojista] = useState({
  razaoSocial: "Pizza Pica",
  email: "cloves@gmail.com",
  nicho: "lanchonete",
  cep: "000000",
  numero: "6666666666",
  cidade: "Blumenau",
  estado: "SC",
  logradouro: "Rua talz",
  senha: "123456",
});
  return (
    <div className="p-8 flex flex-col">
      <h1 className="text-3xl text-[var(--azulescuro)] font-bold text-center mb-8 p-8">
        Perfil
      </h1>
      
  <section className="bg-gray-100 rounded-lg w-[70%] shadow mx-auto p-8">
    <div className="grid grid-cols-2 gap-x-16 gap-y-3 text-[#003b5c]">
      {/* Linha 1 */}
      <p><strong>Razão Social:</strong> {lojista.razaoSocial}</p>
      <p><strong>Nicho da loja:</strong> {lojista.nicho}</p>

      {/* Linha 2 */}
      <p><strong>Email:</strong> {lojista.email}</p>
      <div className="flex gap-4">
        <p><strong>Cep:</strong> {lojista.cep}</p>
        <p><strong>Número:</strong> {lojista.numero}</p>
      </div>

      {/* Linha 3 */}
      <p><strong>Logradouro:</strong> {lojista.logradouro}</p>
      <div className="flex gap-4">
        <p><strong>Cidade:</strong> {lojista.cidade}</p>
        <p><strong>Estado:</strong> {lojista.estado}</p>
      </div>

      {/* Linha 4 */}
      <p><strong>Senha:</strong> {lojista.senha}</p>
<div className="flex justify-center items-center">
  {/* Input escondido */}
  <input
    type="file"
    accept="image/*"
    ref={fileInputRef}
    onChange={(e) => {
      const file = e.target.files[0];
      if (file) {
        const imageURL = URL.createObjectURL(file);
        setFotoPerfil(imageURL);
      }
    }}
    style={{ display: "none" }}
  />

  {/* Foto ou ícone da câmera */}
  <button
    onClick={() => fileInputRef.current.click()}
    className="bg-gray-200 rounded-full w-24 h-24 flex items-center justify-center hover:bg-gray-300 transition overflow-hidden p-0"
  >
    {fotoPerfil ? (
      <img
        src={fotoPerfil}
        alt="Foto de Perfil"
        className="w-full h-full object-cover rounded-full"
      />
    ) : (
      <img
        src="/camera.svg"
        alt="Camera Icon"
        className="w-10 h-10 opacity-70"
      />
    )}
  </button>
</div>
    </div>
  </section>
  

<div className="flex flex-col gap-4 mt-10 items-center">
  <button onClick={() => setIsModalOpen(true)} className="bg-[#003b5c] text-white text-base font-medium py-2 px-10 rounded-md hover:bg-[#005c91] transition w-fit">
    Atualizar informações
  </button>
 <button
  className="bg-[var(--azulescuro)] text-white text-base font-medium py-2 px-6 rounded-md hover:bg-[#005c91] transition"
  onClick={() => setLogoutModal(true)}
>
  Sair da conta
</button>
</div>

<Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  width="max-w-3xl"
  className="bg-white rounded-lg p-10"
>
  <h2 className="text-3xl text-[var(--azulescuro)] font-bold text-center mb-6">
    Atualizar informações do perfil
  </h2>

  <div className="grid grid-cols-2 gap-x-10 gap-y-4 text-[var(--azulescuro)]">

    {/* Razão Social */}
    <div>
      <label className="font-medium">Razão Social</label>
      <input
        className="w-full border rounded-md p-2 mt-1 bg-gray-100"
        value={lojista.razaoSocial}
        onChange={(e) => setLojista({ ...lojista, razaoSocial: e.target.value })}
      />
    </div>

    {/* Nicho */}
    <div>
      <label className="font-medium">Nicho da loja</label>
      <input
        className="w-full border rounded-md p-2 mt-1 bg-gray-100"
        value={lojista.nicho}
        onChange={(e) => setLojista({ ...lojista, nicho: e.target.value })}
      />
    </div>

    {/* Email */}
    <div>
      <label className="font-medium">Email</label>
      <input
        className="w-full border rounded-md p-2 mt-1 bg-gray-100"
        value={lojista.email}
        onChange={(e) => setLojista({ ...lojista, email: e.target.value })}
      />
    </div>

    {/* Celular */}
    <div>
      <label className="font-medium">Celular</label>
      <input
        className="w-full border rounded-md p-2 mt-1 bg-gray-100"
        value={lojista.numero}
        onChange={(e) => setLojista({ ...lojista, numero: e.target.value })}
      />
    </div>

    {/* Logradouro */}
    <div>
      <label className="font-medium">Logradouro</label>
      <input
        className="w-full border rounded-md p-2 mt-1 bg-gray-100"
        value={lojista.logradouro}
        onChange={(e) => setLojista({ ...lojista, logradouro: e.target.value })}
      />
    </div>

    {/* CEP */}
    <div>
      <label className="font-medium">Cep</label>
      <input
        className="w-full border rounded-md p-2 mt-1 bg-gray-100"
        value={lojista.cep}
        onChange={(e) => setLojista({ ...lojista, cep: e.target.value })}
      />
    </div>

    {/* Senha */}
    <div>
      <label className="font-medium">Senha</label>
      <input
        type="password"
        className="w-full border rounded-md p-2 mt-1 bg-gray-100"
        value={lojista.senha}
        onChange={(e) => setLojista({ ...lojista, senha: e.target.value })}
      />
    </div>

    {/* Número */}
    <div>
      <label className="font-medium">Número</label>
      <input
        className="w-full border rounded-md p-2 mt-1 bg-gray-100"
        value={lojista.numero}
        onChange={(e) => setLojista({ ...lojista, numero: e.target.value })}
      />
    </div>

    {/* Cidade */}
    <div>
      <label className="font-medium">Cidade</label>
      <input
        className="w-full border rounded-md p-2 mt-1 bg-gray-100"
        value={lojista.cidade}
        onChange={(e) => setLojista({ ...lojista, cidade: e.target.value })}
      />
    </div>

    {/* Estado */}
    <div>
      <label className="font-medium">Estado</label>
      <input
        className="w-full border rounded-md p-2 mt-1 bg-gray-100"
        value={lojista.estado}
        onChange={(e) => setLojista({ ...lojista, estado: e.target.value })}
      />
    </div>

  </div>

  {/* Botão atualizar */}
  <div className="flex justify-center mt-10">
  <button
    className="bg-[var(--azulescuro)] text-white text-lg font-medium py-2 px-12 rounded-md hover:bg-[#005c91] transition"
    onClick={() => setConfirmModal(true)}  // <<< abre o modal de confirmação
  >
    Atualizar
  </button>
  </div>
</Modal>

<Modal
  isOpen={confirmModal}
  onClose={() => setConfirmModal(false)}
  width="max-w-lg"
  className="bg-white p-10 rounded-lg"
>
  <h2 className="text-2xl text-[var(--azulescuro)] font-bold text-center mb-8">
    Deseja atualizar as informações?
  </h2>

  <div className="flex justify-center gap-14">
    {/* Botão SIM */}
    <button
      className="bg-[var(--azulescuro)] text-white text-lg py-2 px-6 rounded-md hover:bg-[#005c91] transition"
      onClick={() => {
        // AQUI você chama sua função de update
        console.log("Atualizando dados...");
        setConfirmModal(false);
        setIsModalOpen(false);
      }}
    >
      Sim
    </button>

    {/* Botão NÃO */}
    <button
      className="bg-[var(--azulescuro)] text-white text-lg py-2 px-6 rounded-md hover:bg-[#005c91] transition"
      onClick={() => setConfirmModal(false)}
    >
      Não
    </button>
  </div>
</Modal>

<Modal
  isOpen={logoutModal}
  onClose={() => setLogoutModal(false)}
  width="max-w-lg"
  className="bg-white rounded-lg p-10 border-4 border-[#005c91]"
>
  <h2 className="text-2xl font-bold text-[var(--azulescuro)] text-center mb-8">
    Deseja sair da conta?
  </h2>

  <div className="flex justify-around mt-6">
  <button
  className="bg-[var(--azulescuro)] text-white px-6 py-2 rounded-md hover:bg-[#003b5c] transition"
  onClick={() => {
    // Limpa token
    localStorage.removeItem("token");

    // Fecha modal
    setLogoutModal(false);

    // Redireciona pra tela de login
    router.push("/login");
  }}
>
  Sim
</button>

    <button
      className="bg-[var(--azulescuro)] text-white px-6 py-2 rounded-md hover:bg-[#003b5c] transition"
      onClick={() => setLogoutModal(false)}
    >
      Não
    </button>
  </div>
</Modal>

      </div>
      
      );
    }
    