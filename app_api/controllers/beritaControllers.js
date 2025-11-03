const berita = require('../models/berita');

const getAllBerita = async (req, res) => {
    try {
        const result = await berita.find();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createBerita = async (req, res)=> {
    const berita = new beritaSchema({
        judul: req.body.judul,
        deskripsi: req.body.deskripsi,
        isi: req.body.isi,
        tanggal: req.body.tanggal
    })
    
    const hasil = await berita.save();
    res.status(201).json(hasil);
}

module.exports = { getAllBerita, createBerita };