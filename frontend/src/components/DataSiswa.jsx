import React, { useState, useEffect } from "react";
import axios from "axios";

const DataSiswa = () => {
  const [siswa, setSiswa] = useState([]);
  const [showAddData, setShowAddData] = useState(false);
  const [showEditData, setShowEditData] = useState(false);
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");

  const getAllSiswa = async () => {
    const response = await axios.get("http://localhost:3000/siswa");
    setSiswa(response.data);
  };

  const handleAddSiswa = async () => {
    try {
      await axios.post("http://localhost:3000/siswa", {
        nama,
        alamat,
        jurusan,
        tanggal_lahir:
          tanggalLahir && !isNaN(new Date(tanggalLahir))
            ? new Date(tanggalLahir).toISOString()
            : null,
      });
      getAllSiswa();
      setShowAddData(false);
      setNama("");
      setAlamat("");
      setJurusan("");
      setTanggalLahir("");
    } catch (error) {
      console.error("Error adding siswa:", error);
    }
  };

  const handleEditSiswa = async (id) => {
    try {
      await axios.put(`http://localhost:3000/siswa/${id}`, {
        nama,
        alamat,
        jurusan,
        tanggal_lahir:
          tanggalLahir && !isNaN(new Date(tanggalLahir))
            ? new Date(tanggalLahir).toISOString()
            : null,
      });
      getAllSiswa();
      setShowEditData(false);
      setNama("");
      setAlamat("");
      setJurusan("");
      setTanggalLahir("");
    } catch (error) {
      console.error("Error editing siswa:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      if (window.confirm("Are you sure you want to delete this siswa?")) {
        await axios.delete(`http://localhost:3000/siswa/${id}`);
      }
      getAllSiswa();
    } catch (error) {
      console.error("Error deleting siswa:", error);
    }
  };

  useEffect(() => {
    getAllSiswa();
  }, []);

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Daftar Siswa</h2>
        <button
          onClick={() => setShowAddData(!showAddData)}
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded"
        >
          + Tambah Siswa
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 divide-y divide-gray-200 shadow-sm rounded-lg">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium">ID</th>
              <th className="px-4 py-2 text-left text-sm font-medium">Nama</th>
              <th className="px-4 py-2 text-left text-sm font-medium">
                Alamat
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium">
                Jurusan
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium">
                Tanggal Lahir
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {siswa.map((sis, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="px-4 py-2 text-sm">
                  {showEditData === sis.id ? "Auto" : sis.id}
                </td>
                <td className="px-4 py-2 text-sm">
                  {showEditData === sis.id ? (
                    <input
                      type="text"
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                    />
                  ) : (
                    sis.nama
                  )}
                </td>
                <td className="px-4 py-2 text-sm">
                  {showEditData === sis.id ? (
                    <input
                      type="text"
                      value={alamat}
                      onChange={(e) => setAlamat(e.target.value)}
                    />
                  ) : (
                    sis.alamat
                  )}
                </td>
                <td className="px-4 py-2 text-sm">
                  {showEditData === sis.id ? (
                    <input
                      type="text"
                      value={jurusan}
                      onChange={(e) => setJurusan(e.target.value)}
                    />
                  ) : (
                    sis.jurusan
                  )}
                </td>
                <td className="px-4 py-2 text-sm">
                  {showEditData === sis.id ? (
                    <input
                      type="date"
                      value={tanggalLahir}
                      onChange={(e) => setTanggalLahir(e.target.value)}
                    />
                  ) : sis.tanggal_lahir ? (
                    new Date(sis.tanggal_lahir).toLocaleDateString("id-ID")
                  ) : (
                    "-"
                  )}
                </td>
                <td className="px-4 py-2 text-sm space-x-2">
                  {showEditData === sis.id ? (
                    <>
                      <button
                        onClick={() => handleEditSiswa(sis.id)}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setShowEditData(false)}
                        className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded text-sm"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setShowEditData(sis.id);
                          setNama(sis.nama);
                          setAlamat(sis.alamat);
                          setJurusan(sis.jurusan);
                          setTanggalLahir(
                            sis.tanggal_lahir?.split("T")[0] || ""
                          );
                        }}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-1 rounded text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(sis.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                      >
                        Hapus
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}

            {showAddData && (
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-2 text-sm">Auto</td>
                <td className="px-4 py-2 text-sm">
                  <input
                    type="text"
                    placeholder="masukkan nama"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                  />
                </td>
                <td className="px-4 py-2 text-sm">
                  <input
                    type="text"
                    placeholder="masukkan alamat"
                    value={alamat}
                    onChange={(e) => setAlamat(e.target.value)}
                  />
                </td>
                <td className="px-4 py-2 text-sm">
                  <input
                    type="text"
                    placeholder="masukkan jurusan"
                    value={jurusan}
                    onChange={(e) => setJurusan(e.target.value)}
                  />
                </td>
                <td className="px-4 py-2 text-sm">
                  <input
                    type="date"
                    placeholder="masukkan tanggal lahir"
                    value={tanggalLahir}
                    onChange={(e) => setTanggalLahir(e.target.value)}
                  />
                </td>
                <td className="px-4 py-2 text-sm space-x-2">
                  <button
                    onClick={() => setShowAddData(false)}
                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddSiswa}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
                  >
                    Submit
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataSiswa;
