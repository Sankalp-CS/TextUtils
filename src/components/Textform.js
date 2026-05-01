import React, { useState } from 'react'

export default function Textform(props) {
  const [text,setText]=useState('');

  const handleUpclick=()=>{
    // console.log("Upper was clicked"+text);
    let newtext=text.toUpperCase();
    setText(newtext);
        props.showAlert("Converted to upperrcase","success");

  }
  const handleLoclick=()=>{
    // console.log("Upper was clicked"+text);
    let newtext=text.toLowerCase();
    setText(newtext);
    props.showAlert("Converted to lowercase","success");
  }
  const handleClearclick=()=>{
    // console.log("Upper was clicked"+text);
    let newtext=("");
    setText(newtext);
    props.showAlert("Text-clear","success");
  }
  const handleOnchange=(event)=>{
        // console.log("On change");
        setText(event.target.value);
  }
  return (
    <>
    <div className='container' style={{color:props.mode==='dark'?'white':'#042743'}}>
    <h1>{props.heading}</h1>
    <div className="mb-3">
      <label htmlFor="myBox" className="form-label"></label>
      <textarea className="form-control" value={text} onChange={handleOnchange} style={
      {backgroundColor:props.mode==='dark'?'grey':'white',color:props.mode==='dark'?'white':'#042743'}}id="myBox" rows="8"></textarea>
    </div>
    <button className='btn btn-primary mx-3' onClick={handleUpclick}>Convert to uppercase</button>
    <button className='btn btn-primary mx-3' onClick={handleLoclick}>Convert to lowercase</button>
    <button className='btn btn-primary mx-3' onClick={handleClearclick}>Clear text</button>

    </div>
    <div className='container my-3' style={{color:props.mode==='dark'?'white':'#042743'}}>
      <h1>Your text summary</h1>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008*text.split(" ").length} Minutes read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Enter something in textbox above to preview it"}</p>
    </div>
    </>
  )
}
