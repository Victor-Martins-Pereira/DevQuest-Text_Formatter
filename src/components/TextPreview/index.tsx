interface TextPreviewProps {
  userText: string;
  color: string;
}

const TextPreview = ({ userText, color }: TextPreviewProps) => {
  return (
    <p
      style={{ color: color }}
      className={`p-2 border w-[266px] h-[88px] border-none wrap-break-word rounded-lg bg-[linear-gradient(to_top,#b9f8cf,#bedbff)] lg:bg-[linear-gradient(to_top,#bedbff,#b9f8cf)] ${
        userText.length >= 80 ? "overflow-y-scroll" : ""
      }`}
    >
      {userText}
    </p>
  );
};

export default TextPreview;
