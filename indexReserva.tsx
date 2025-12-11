const [text, setText] = useState("");
const [textColor, setTextColor] = useState("text-black");

return (
  <>
    <section className="h-dvh w-dvw bg-purple-950">
      <h1 className="text-white flex justify-center p-8 text-5xl ">
        Formatador de textos
      </h1>
      <div className="flex justify-center p-3 text-white">
        <label htmlFor="color-pick">Selecione Uma cor para o texto: </label>

        <input
          id="color-pick"
          className="cursor-pointer animate-bounce"
          type="color"
          onChange={(event) => setTextColor(event.target.value)}
        />
      </div>

      <div className="flex flex-col items-center">
        <textarea
          className="flex resize-none border-none bg-[linear-gradient(to_top,#bedbff,#b9f8cf)] rounded-lg p-2 focus:outline-none cursor-pointer transition duration-500 ease-in-out transform hover:-translate-y-0.5"
          rows={3}
          cols={40}
          placeholder="Digite seu texto aqui:"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <h3 className="text-white mt-4">Seu texto:</h3>
        <p
          style={{ color: textColor }}
          className={`p-2 mt-2 border w-[322px] h-[86px] rounded-lg bg-[linear-gradient(to_top,#b9f8cf,#bedbff)] 
            ${text.length >= 135 ? "overflow-y-scroll" : ""}  border-none`}
        >
          {text}
        </p>
      </div>
      <div className="p-1 mt-3 flex justify-center gap-3 ">
        <button
          className="w-25 h-10 rounded-lg border bg-blue-400 text-white cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y-1"
          onClick={() => setText(text.toUpperCase())}
        >
          UpperCase
        </button>
        <button
          className="w-25 h-10 rounded-lg border bg-green-400 text-white cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y-1 "
          onClick={() => setText(text.toLowerCase())}
        >
          LowerCase
        </button>

        <button
          className="w-25 h-10 rounded-lg border bg-red-400 text-white cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y-1 "
          onClick={() => setText("")}
        >
          Limpar
        </button>
      </div>
    </section>
  </>
);
