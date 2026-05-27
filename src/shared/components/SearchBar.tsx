import { useEffect, useState } from "react";

interface Props {
  titulo: string;
  placeholder: string | "Hola";
  onQuery: (query: string) => void;
}

export default function customSearchBar(props: Props) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timeOutId = setTimeout(() => {
      props.onQuery(query);
    }, 700);

    return () => {
      clearTimeout(timeOutId); //limpia el timeout anterior para evitar que se ejecute si el usuario sigue escribiendo antes de que se cumpla el tiempo establecido, lo que mejora el rendimiento y evita llamadas innecesarias a la función onQuery.
    };
  }, [props.onQuery, query]);

  const handleSearch = () => {
    props.onQuery(query);
    setQuery("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder={props.placeholder}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
        }}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSearch}>{props.titulo}</button>
    </div>
  );
}
