interface Props {
  searches: string[];
  onLabelClicked: (term: string) => void;
}
export default function customPreviousSearches(props: Props) {
  return (
    <div className="previous-searches">
      <h2>Busquedas anteriores</h2>
      <ul className="previous-searches-list">
        {props.searches.map((search, index) => (
          <li
            key={index}
            onClick={() => props.onLabelClicked && props.onLabelClicked(search)}
          >
            {search}
          </li>
        ))}
      </ul>
    </div>
  );
}
