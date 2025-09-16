// En enkel komponent för en spelruta
type GameSquareProps = {
  value: "X" | "O" | null;
  onClick: () => void;
};

const GameSquare = ({ value, onClick }: GameSquareProps) => {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
};

export default GameSquare;
