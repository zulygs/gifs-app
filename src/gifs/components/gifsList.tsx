import type { Gif } from "../intefaces/gif.interface";

interface Props {
  gifs: Gif[];
}

export default function gifsList(props: Props) {
  return (
    <div className="gifs-container">
      {props.gifs.map((gif) => (
        <div key={gif.id} className="gif-card">
          <img src={gif.url} alt={gif.title} />
          <p>
            {gif.title} - {gif.width}x{gif.height}
          </p>
        </div>
      ))}
    </div>
  );
}
