interface TextFormmatterProps {
  onUpper: () => void;
  onLower: () => void;
}

const TextFormmatter = ({ onUpper, onLower }: TextFormmatterProps) => {
  return (
    <div className="p-1 mt-3 flex justify-center gap-3 ">
      <button
        className="w-25 h-10 rounded-lg border bg-blue-400 text-white cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y-1"
        onClick={onUpper}
      >
        UpperCase
      </button>
      <button
        className="w-25 h-10 rounded-lg border bg-green-400 text-white cursor-pointer transition duration-300 ease-in-out transform hover:-translate-y-1 "
        onClick={onLower}
      >
        LowerCase
      </button>
    </div>
  );
};

export default TextFormmatter;
