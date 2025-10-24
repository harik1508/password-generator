import React from 'react';

function functionClick() {

    const clickHandler = () => {
        console.log("Button clicked")
    }
  return (
    <div>
        <button onClick = {clickHandler}>Click</button>
    </div>
  )
}

export default functionClick