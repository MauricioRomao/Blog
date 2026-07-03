"use client"
import { loginAction } from "@/app/actions/auth";
import { useActionState, useState } from "react";
import { pegarData } from "@/utils/Date";

type LoginState = {
    error: string | null
}

const initialState: LoginState = {
    error: null
}
export const LoginForm = () => {
    const [state, formAction, isPending] = useActionState(loginAction, initialState)

  const { mes, dia} = pegarData();

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4 font-sans selection:bg-blue-500 selection:text-white">
            <div className="relative w-full max-w-5xl rounded-3xl bg-white shadow-xl shadow-slate-200/80 border border-slate-100 flex overflow-hidden min-h-[600px]">

                {/* Lado Esquerdo: Formulário de Login */}
                <div className="w-full md:w-1/2 p-8 lg:p-16 flex flex-col justify-between bg-white z-10">
                    <div>
                        {/* Logo */}
                        <div className="flex items-center gap-2 mb-2 text-slate-800">
                            <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                            </svg>

                            <span className="font-serif italic font-bold text-xl tracking-wide">Dev Mauro Blog</span>
                        </div>

                        <p className="text-xs text-slate-400 font-light mb-8">
                        </p>

                        {/* Formulário */}
                        <form className="space-y-5" action={formAction} >
                            <div>
                                <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="Digite o Email"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Password</label>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    placeholder="Passowrd"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                                />
                            </div>
                            {state?.error && (
                                <p className="text-red-500 text-sm">{state.error}</p>
                            )}
                            {/* Opções Extras */}
                            <div className="flex items-center justify-between text-xs pt-1">

                                <a href="#" className="text-slate-800 font-bold hover:underline">
                                    Forget Passowrd ?
                                </a>
                            </div>

                            {/* Botão de Envio */}
                            <button
                                type="submit"
                                disabled={isPending}
                                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm shadow-lg shadow-blue-600/20 transition-all active:scale-[0.99]"
                            >
                                {isPending ? 'Entrando...' : 'Entrar'}
                            </button>
                        </form>
                    </div>

                    {/* Link Criar Conta */}
                    <div className="text-center text-xs mt-8">
                        <a href="#" className="text-slate-800 font-bold hover:underline">
                            I don&apos;t have Account !
                        </a>
                    </div>
                </div>

                {/* Lado Direito: Ilustração do Calendário/Dashboard */}
                <div className="hidden md:flex w-1/2 bg-slate-50/50 border-l border-slate-100 flex-col justify-between items-center p-8 relative">
                    <div className="my-auto relative flex items-center justify-center w-full">

                        {/* Grid de Calendário de Fundo */}
                        <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-3 flex gap-1 items-center max-w-sm scale-95 opacity-80 select-none">
                            <div className="bg-blue-600 text-white rounded-lg p-2 text-center text-xs min-w-[36px]">
                                <div className="font-light">1</div>
                                <div className="font-bold">12</div>
                            </div>
                            <div className="text-slate-600 rounded-lg p-2 text-center text-xs min-w-[36px]">
                                <div className="font-light text-slate-400">2</div>
                                <div className="font-bold">14</div>
                            </div>
                            <div className="text-slate-600 rounded-lg p-2 text-center text-xs min-w-[36px]">
                                <div className="font-light text-slate-400">3</div>
                                <div className="font-bold">-</div>
                            </div>
                            {/* Espaço Vazio para o Card Central */}
                            <div className="min-w-[60px]"></div>
                            <div className="text-slate-600 rounded-lg p-2 text-center text-xs min-w-[36px]">
                                <div className="font-light text-slate-400">5</div>
                                <div className="font-bold">7</div>
                            </div>
                            <div className="text-slate-600 rounded-lg p-2 text-center text-xs min-w-[36px]">
                                <div className="font-light text-slate-400">6</div>
                                <div className="font-bold">17</div>
                            </div>
                            <div className="text-slate-600 rounded-lg p-2 text-center text-xs min-w-[36px]">
                                <div className="font-light text-slate-400"></div>
                                <div className="font-bold">-</div>
                            </div>
                        </div>

                        {/* Card Central Flutuante (24) */}
                        <div className="absolute bg-white border border-slate-100 shadow-2xl shadow-slate-300 rounded-2xl p-4 text-center min-w-[85px] transform -rotate-6 left-[42%] top-[-25%] z-20">
                            <div className="text-slate-800 font-bold text-sm mb-1">{mes}</div>
                            <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg mx-auto shadow-md shadow-blue-600/30">
                               {dia}
                            </div>
                        </div>

                    </div>

                    {/* Rodapé Direto */}
                    <div className="w-full max-w-xs bg-white/60 backdrop-blur-sm border border-slate-100 rounded-xl py-3 text-center text-[10px] text-slate-400">
                        <div className="flex items-center justify-center gap-1 font-serif italic text-slate-600 font-bold mb-0.5">
                            <svg className="w-3 h-3 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                          Mauro Romão
                        </div>
                        Allright reserved 2026
                    </div>
                </div>

            </div>
        </div>
    );
}
