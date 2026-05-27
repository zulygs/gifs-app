import type { Gif } from "../intefaces/gif.interface";
import type { GiphyResponse } from "../intefaces/giphy.response";
import { giphyApi } from "./api/giphy.api";

export const getGifsQuery = async (query: string): Promise<Gif[]> => {
  const response = await giphyApi<GiphyResponse>("/search", {
    params: {
      q: query,
      limit: 10,
    },
  });
  console.log({ response });

  return response.data.data.map((gif) => ({
    id: gif.id,
    title: gif.title,
    url: gif.images.fixed_height.url,
    width: parseInt(gif.images.fixed_height.width, 10),
    height: parseInt(gif.images.fixed_height.height, 10),
  }));
};
