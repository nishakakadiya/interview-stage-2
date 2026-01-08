import { useCallback, useEffect, useState } from 'react';
import Form from './Form';
import Content from './Content';

// const inputCode = ['simple code', 'settimeout', 'promise'];

function App() {
  // const [microqueue, setMicroqueue] = useState([]);
  // const [macroqueue, setMacroqueue] = useState([]);
  // const [callStack, setCallStack] = useState([]);

  // useEffect(() => {
  //   fetch('').then((res) => {
  //     return res.json();
  //   });
  // }, []);

  // const a = 5;
  // parent -> 2 childs - 1 form (2 input text, 1 btn) -
  // -> div -> text hi -> in red if content in 1st -> blue if in 2nd
  // -> both in green
  // -> if submit clicked in yellow
  const [input1, setInput1] = useState(null);
  const [input2, setInput2] = useState(null);
  const submit = useState(false);

  const handleInput1Change = useCallback((e) => {
    setInput1(e.target.value);
  }, []);
  const handleInput2Change = useCallback((e) => {
    setInput2(e.target.value);
  }, []);
  const handleSubmitChange = useCallback(() => {
    console.log('here');
    submit[1](true);
  }, []);

  useEffect(handleSubmitChange, [handleSubmitChange]);

  useEffect(() => {
    const candidates = [
      { name: 'Jack', age: 20, skills: 'React Developer' },
      { name: 'Barry', age: 21, skills: 'React Developer' },
      { name: 'Joey', age: 22, skills: 'Web Developer' },
      { name: 'Chandler', age: 23, skills: 'Java Developer' },
    ];

    const assortedCandidates = [...candidates];
    const requiredData = assortedCandidates.find(
      (data) => data.name === 'Barry'
    );
    requiredData.age = 30;

    const originalData = candidates.find((data) => data.name === 'Barry');

    const candidate1 = { name: 'John', age: 25, skills: 'front end dev' };

    let condidateData = { ...candidate1 };
    condidateData.age = 28;

    console.log(
      candidate1.age,
      condidateData.age,
      requiredData.age,
      originalData.age
    );

    // value of candidate1.age
    // value of condidateData.age

    // value of requiredData.age
    // value of originalData.age
  }, []);
  return (
    <>
      <Form
        handleInput1Change={handleInput1Change}
        handleInput2Change={handleInput2Change}
        handleSubmitChange={handleSubmitChange}
      />
      <Content input1={input1} input2={input2} submit={submit[0]} />
    </>
  );
}

export default App;
