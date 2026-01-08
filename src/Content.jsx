import React, { useMemo } from 'react';

const Content = ({ input1, input2, submit }) => {
  const color = useMemo(() => {
    if (submit) {
      return 'yellow';
    } else if (input1 && input2) {
      return 'green';
    } else if (input2) {
      return 'blue';
    } else if (input1) {
      return 'red';
    }
  }, [input1, input2, submit]);
  return <div style={{ color }}>Hi</div>;
};

export default Content;
