      
//{} this parameter is used for the adding attribute to the heading like id , class.
const heading = React.createElement("h1", {id:"heading"}, "Hello World From React"); //here it create only heding object.

console.log(heading);
      const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);
      //render gettting a heading object and it will be convert it object into the h1 tag
