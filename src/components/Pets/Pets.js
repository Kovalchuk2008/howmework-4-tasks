import './Pets.css';

export function Pets(props ) {
  return (
    <div id="main">
      <h2>{props.name}</h2>
      <p>{props.breed}</p>
      <p>{props.age}</p>
      <img src={props.photo}/>
    </div>
  );
}

export function PetsList() {
  return (
    <div id="pets_container">
      <Pets name="Simba" breed="Maine Coon" age="3" photo="Maine.jpg" />
      <Pets name="Teddy" breed="Spitz" age="6" photo="Spitz.jpg" />
      <Pets name="Jorik" breed="Kakadu" age="5" photo="Kakadu.jpg" />
    </div>
  );
} 