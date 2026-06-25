
function Figuer({title, desc, url}){

  return(
  <figure>
    <h2>{title}</h2>
    <img alt="img" src={url} />
    <figcaption>{desc}</figcaption>
  </figure>

  );
}

export default Figuer;