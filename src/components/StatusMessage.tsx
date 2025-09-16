// Komponent som visar vem som ska spela eller vem som vann
type StatusMessageProps = {
  winner: "X" | "O" | null;
  isTie: boolean;
  currentPlayer: "X" | "O";
};

const StatusMessage = ({
  winner,
  isTie,
  currentPlayer,
}: StatusMessageProps) => {
  return (
    <div className="status">
      {winner ? (
        <p>{winner} har vunnit! 🎉</p>
      ) : isTie ? (
        <p>Det blev oavgjort! 🤝</p>
      ) : (
        <p>
          Det är <strong>{currentPlayer}</strong>s tur att spela
        </p>
      )}
    </div>
  );
};

export default StatusMessage;
