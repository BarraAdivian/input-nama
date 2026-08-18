import React, { useState } from 'react'

function PraktikTwo() {
  const [nama, setNama] = useState("Ali");

  const ubahNama = () => {
    setNama("Fulan");
  };

  return (
    <>
      <h1>{nama}</h1>
      <button onClick={ubahNama}>Change Name</button>
    </>
  )
}

export default PraktikTwo