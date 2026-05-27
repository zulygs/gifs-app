
interface Props{
    titulo:string,
    descripcion:string
}
export const CustomHeader = (props: Props) => {
  return (
    <div className="content-center">
      <h1>{props.titulo}</h1>
      <p>{props.descripcion}</p>
    </div>
  );
};
