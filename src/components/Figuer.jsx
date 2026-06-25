import img from "../images/img-1.jpg"

function Figuer(){

  return(
  <figure>
    <img alt="img-1" src={img} />
    <figcaption>Work 1 description</figcaption>
  </figure>

  );
}

export default Figuer;