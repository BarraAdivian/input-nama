import { useEffect, useRef, useState } from "react";

function Praktik() {
    const [nama, setNama] = useState("Ahmad");
    const [angka, setAngka] = useState(0);
    const pertamaKali = useRef(true);

    useEffect(() => {
        console.log("Dashboard Santri berhasil dijalankan");
    }, []);

    useEffect(() => {
        console.log(`Angka sekarang: ${angka}`);
    }, [angka]);

    useEffect(() => {
        document.title = `Angka: ${angka}`;
    }, [angka]);

    return (
        <>
            <h1>DASHBOARD SANTRI</h1>

            <label>
                Nama Santri :{" "}
                <input
                    type="text"
                    value={nama}
                    onChange={(event) => setNama(event.target.value)}
                />
            </label>

            <h2>Halo, {nama}</h2>

            <h2>Angka : {angka}</h2>

            <button onClick={() => setAngka(angka + 1)}>
                Tambah
            </button>
        </>
    );
}

export default Praktik;