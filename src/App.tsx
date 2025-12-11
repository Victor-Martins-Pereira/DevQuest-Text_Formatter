import { useState } from "react";
import "./styles/index.css";
import ColorPicker from "./components/ColorPicker";
import TextFormmatter from "./components/TextFormmatter";
import TextArea from "./components/TextArea";
import TextPreview from "./components/TextPreview";
import Button from "./components/Button";

function App() {
  const [text, setText] = useState("");
  const [textColor, setTextColor] = useState("#000000");
  const applyUpper = () => setText(text.toUpperCase());
  const applyLower = () => setText(text.toLowerCase());
  const resetAll = () => {
    alert(`A label deste botão é: ${resetAll.name}`);
    setText("");
  };
  const copytext = () => {
    alert(`A label deste botão é: ${copytext.name}`);
    navigator.clipboard.writeText(text);
  };

  return (
    <>
      <section className="h-dvh w-dvw bg-linear-to-r from-violet-600 to-teal-500">
        <h1 className="text-white flex justify-center p-3 text-5xl ">
          Desafio 01
        </h1>
        <p className="text-white flex justify-center mb-5 text-2xl">
          Formatador de textos
        </p>
        <ColorPicker onChangeColor={setTextColor} />
        <div className="flex flex-row gap-5 justify-center items-center max-lg:flex-col max-lg:gap-0">
          <TextArea userText={text} onChangeText={setText} />
          <h3 className="text-white mt-4">Seu texto:</h3>
          <TextPreview userText={text} color={textColor} />
        </div>
        <TextFormmatter onUpper={applyUpper} onLower={applyLower} />
        <Button copyText={copytext} resetAll={resetAll} />
      </section>
    </>
  );
}

export default App;
