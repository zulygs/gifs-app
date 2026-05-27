import { useState,useRef } from "react";
import { getGifsQuery } from "../../gifs/actions/get-gifs-by-query.actions";
import type { Gif } from "../../gifs/intefaces/gif.interface";

export const useGifs = () => {
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
const gifsCache=useRef<Record<string, Gif[]>>({});

  const handleTermClicked = async (term: string) => {
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term]);
      return;
    }
    const gifsResponse = await getGifsQuery(term);
    setGifs(gifsResponse);
  };

  const handleSearch = async (query: string = "") => {
    query = query.trim().toLowerCase();
    if (query.length === 0) return;
    if (previousTerms.includes(query)) return;
    setPreviousTerms([query, ...previousTerms.slice(0, 8)]);
    const gifsResponse = await getGifsQuery(query);
    setGifs(gifsResponse);
    gifsCache.current[query] = gifsResponse;
    console.log(gifsCache.current);
  };

  return {
    gifs,
    handleSearch,
    previousTerms,
    handleTermClicked,
  };
};
