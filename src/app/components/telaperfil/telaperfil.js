"use client";
import { useState } from "react";
export default function Telaperfil() {
    const [lojista] = useState({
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
<div className="flex justify-start items-center">
  <button className="bg-gray-200 p-4 rounded-md hover:bg-gray-300 transition">
    <img src="/camera.svg" alt="Camera Icon" className="w-6 h-6" />
  </button>
</div>
    </div>
  </section>
<div className="flex flex-col gap-4 mt-10 items-center">
  <button className="bg-[#003b5c] text-white text-base font-medium py-2 px-10 rounded-md hover:bg-[#005c91] transition w-fit">
    Atualizar informações
  </button>
  <button className="bg-[#003b5c] text-white text-base font-medium py-2 px-10 rounded-md hover:bg-[#005c91] transition w-fit">
    Sair
  </button>
</div>
      </div>
      
      );
    }