import ChatInterface from "@/components/ChatInterface";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24 bg-black selection:bg-indigo-500/30">

      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex absolute top-10 px-10">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-zinc-800 bg-gradient-to-b from-zinc-950 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-zinc-900/50 lg:p-4 lg:dark:bg-zinc-900/50">
          Personal AI&nbsp;
          <code className="font-mono font-bold">Concept v1</code>
        </p>
      </div>

      <div className="relative flex place-items-center mb-10 before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-to-br before:from-transparent before:to-indigo-500 before:opacity-10 before:blur-3xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-to-t after:from-cyan-900 after:via-indigo-900 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-indigo-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px]">
        <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 text-center tracking-tight">
          Sanal İkizimle Tanışın
        </h1>
      </div>

      <p className="text-zinc-400 text-center max-w-lg mb-12 leading-relaxed">
        Benim yerime teknik mülakatlara giren, projelerimi anlatan ve mimari yaklaşımlarımı savunan AI asistanım.
        <br />
        <span className="text-xs text-zinc-600 mt-2 block">(Mock Data Mode Aktif)</span>
      </p>

      <ChatInterface />

    </main>
  );
}
