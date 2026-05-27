import GifsList from "./gifs/components/gifsList";
import CustomPreviousSearches from "./gifs/components/PreviousSearches";
import { useGifs } from "./gifs/hooks/useGifs";
import { CustomHeader } from "./shared/components/custom-header";
import CustomSearchBar from "./shared/components/SearchBar";

export const GifsApp = () => {
  const { gifs, handleSearch, previousTerms, handleTermClicked } = useGifs();//el use va con minuscula porque es un hook, no es un componente, es una función que devuelve un objeto con el estado y las funciones para manejarlo


  return (
    <>
      <CustomHeader
        titulo={"Gifs App"}
        descripcion={"Descubre y comparte el gift perfecto para cada momento."}
      />
      <CustomSearchBar
        titulo={"Buscar"}
        placeholder={"Busca tu gif favorito..."}
        onQuery={handleSearch}
      />
      <CustomPreviousSearches
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
      />
      <GifsList gifs={gifs} />
    </>
  );
};
