import UseState from 'react';

function MenyimpanData() {
    const [angka, setAngka] = useState(0);

    function tambah() {
        console.log(angka + 1);
        setAngka(angka + 1);
    }

    return (
        <div>
            <h1>Angka: {angka}</h1>
            <button onClick={tambah}>Tambah</button>
        </div>
    );
}

export default MenyimpanData;