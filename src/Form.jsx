import React from 'react';

const Form = ({
  handleInput1Change,
  handleInput2Change,
  handleSubmitChange,
}) => {
  return (
    <div>
      <input name="input1" onChange={handleInput1Change} />
      <input onChange={handleInput2Change} name="input2" />
      <button onClick={handleSubmitChange}>Submit</button>
    </div>
  );
};

export default Form;
