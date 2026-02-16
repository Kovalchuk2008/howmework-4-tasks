import './Films.css';

export function Films(props) {
  return (
    <div id="main">
      <h2>{props.name}</h2>
      <p>{props.description}</p>
      <p>{props.year}</p>
      <p>{props.studio}</p>
      <p>{props.genre}</p>
      <img src={props.img} />
    </div>
  );
};

export function FilmList(props) {
  return (
    <div id="container">
    <Films name ="Avatar: The Way of Water" description="James Cameron" year="2025" studio="20th Century Fox" genre="Fantasy, adventure" img="Avatar.jpeg" />
    <Films name ="The Lord of the Rings: The Return of the King" description="Peter Jackson" year="2003" studio="New Line Cinema" genre="fantasy, adventure, drama" img="Elden.jpg" />
    <Films name ="The Hobbit: An Unexpected Journey" description="Peter Jackson" year="2012" studio="New Line Cinema" genre="fantasy, adventure" img="Hobbit.jpg" />
    </div>
  );
}