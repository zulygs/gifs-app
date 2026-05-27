import { useState } from "react";

export const useCounter = (valor:number) => {
  const [counter, setCounter] = useState(valor);

  const handleAdd = () => {
    setCounter(counter + 1);
  };
  const handleSubstract = () => {
    setCounter(counter - 1);
  };

  const handleReset = () => {
    setCounter(5);
  };

  return {
    //values
    counter: counter,
    //metodos
    handleAdd: handleAdd,
    handleSubstract: handleSubstract,
    handleReset: handleReset,
  };
};
