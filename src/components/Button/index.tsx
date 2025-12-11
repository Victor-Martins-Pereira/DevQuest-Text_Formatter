interface PropLabelProps {
  resetAll: () => void;
  copyText: () => void;
}

const Button = ({ resetAll, copyText }: PropLabelProps) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-center">
        <h1 className="text-white p-3 text-5xl">Desafio 2</h1>
      </div>
      <div className="flex justify-center gap-3">
        <button
          className="w-25 h-10 rounded-lg border bg-orange-500 text-white cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y-1 "
          onClick={copyText}
        >
          Copiar
        </button>
        <button
          className="w-25 h-10 rounded-lg border bg-red-400 text-white cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y-1 "
          onClick={resetAll}
        >
          Limpar
        </button>
      </div>
    </div>
  );
};

export default Button;
