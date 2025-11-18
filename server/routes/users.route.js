const express = require('express');
const route = express.Router();
const { Users, Posts } = require('../models');

route.get("/", async (req, res) => {
    try {
        const user = await Users.findAll({
            include : [{
                model: Posts,
                as: 'posts'
            }]
        });
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: 'Gagal Mendapatkan Data!!!' });
    }
});

route.get("/:id", async (req, res) => {
    try {
        const user = await Users.findByPk(req.params.id);
        if (Users) {
            res.json(user)
        } else {
            res.status(404).json({ message : 'Data Not Found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Gagal Mendapatkan Data Sesuai ID!!!' });
    }
});

route.post("/", async (req, res) => {
    try {
        const newUser = await Users.create(req.body);
        res.status(201).json(newUser)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

route.put("/:id", async (req, res) => {
    try {
        const [updateUser] = await Users.update(req.body, {
            where: { id: req.params.id }
        });

        if (updateUser) {
            const uUsers = await Users.findByPk(req.params.id);
            res.json(uUsers);
        } else {
            res.status(404).json({ error : 'Data Not Found!!!' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

route.delete("/:id", async (req, res) => {
    try {
        const deleted = await Users.destroy({
            where: { id: req.params.id }
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Data Not Found!!!' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Gagal Menghapus Data!!!' });
    }
});

module.exports = route;
