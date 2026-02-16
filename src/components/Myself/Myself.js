import './Myself.css';

export function Myself(props) {
  return (
    <div id ="main">
      <h2>{props.name} {props.surname}</h2>
      <p>{props.phone}</p>
      <p>{props.email}</p>
      <p>{props.address}</p>
      <p>{props.experience}</p>
       <p> {props.skills}</p>
       <img src={props.photo}/>
    </div>
  );
} 

export function MyselfList(props) {
  return (
    <div id ="container_myself">
    <Myself name = "Artem" surname="Kovalchuk" phone="5288324" email="kovalchukartem@gmail.com" address="21 str, odessa" experience="2 years in college" skills="JavaScript, React, Node.js" photo="Iam.jpeg"/>
    </div>
  );
}
