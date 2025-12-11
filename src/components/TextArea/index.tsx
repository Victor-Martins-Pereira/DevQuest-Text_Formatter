interface TextAreaProps {
  userText: string;
  onChangeText: (text: string) => void;
}

const TextArea = ({ userText, onChangeText }: TextAreaProps) => {
  return (
    <textarea
      className="flex resize-none border-none bg-[linear-gradient(to_top,#bedbff,#b9f8cf)] rounded-lg p-2 focus:outline-none cursor-pointer transition duration-500 ease-in-out transform hover:-translate-y-0.5"
      rows={3}
      cols={30}
      placeholder="Digite seu texto aqui:"
      value={userText}
      onChange={(event) => onChangeText(event.target.value)}
    />
  );
};

export default TextArea;
