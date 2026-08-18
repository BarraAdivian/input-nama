import { useState } from "react";

function Praktik() {
    const [nilai, setNilai] = useState(0);

     function tambah() {
        setNilai(nilai + 1);
    };

     function kurang() {
        setNilai(nilai - 1);
    };

    return (
        <>
            <h1>Nilai : {nilai}</h1>
            <button onClick={tambah}>Tambah</button>
            <br />
            <button onClick={() => setNilai(nilai + 2)}>Tambah 2</button>
            <br />
            <button onClick={kurang}>Kurang</button>
            <br />
            <button onClick={() => setNilai(nilai - 2)}>Kurang 2</button>
        </>
    )
}

export default Praktik;