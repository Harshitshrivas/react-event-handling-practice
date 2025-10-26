const App = () => {
  function handleClick() {
    console.log('Button clicked!')
  }
  function handleMouseEnter() {
    console.log('Mouse entered!')
  }
  function inputchnage() {
    console.log("Someone is typing");
  }
  function inputchangeinline(val) {
    console.log(val);
  }
  return (
    <div>
      {/* Comment: This is a simple React component with bahar function*/}
     <button onMouseEnter={handleMouseEnter} onClick={handleClick}
     >Click</button>

     {/* Inline function as event handler */}
     <button onClick={()=>{
      console.log("Button Clicked");
     }}>Click meee</button>
      
      {/* Input field with onClick event */}
     <input onClick={()=>{
      console.log("Input clicked");
     }} type="text" placeholder="Enter Name" />
     
     {/* Input field with onChange event */}
     <input onChange={inputchnage} type="text" placeholder="Enter Name" />
      
     {/* Input field with inline onChange event */} 
     <input onChange={(elem)=>{
      console.log(elem.target.value);
      }} type="text" placeholder="Enter Namee" />

      {/* Input field with inline onChange event calling a separate function */}
     <input onChange={function(elem){
      inputchangeinline(elem.target.value);
      }} type="text" placeholder="Enter" />

    </div>
  )
}

export default App