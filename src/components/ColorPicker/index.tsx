interface ColorPickerProps {
  onChangeColor: (color: string) => void;
}

const ColorPicker = ({ onChangeColor }: ColorPickerProps) => {
  return (
    <div className="flex justify-center p-3 text-white">
      <label htmlFor="color-pick">Selecione Uma cor para o texto: </label>

      <input
        id="color-pick"
        className="cursor-pointer pl-1 animate-bounce"
        type="color"
        onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
          onChangeColor(event.target.value)
        }
      />
    </div>
  );
};

export default ColorPicker;
