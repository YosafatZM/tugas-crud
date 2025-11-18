const express = require('express');
const route = express.Router();
const { Users, Posts } = require('../models');

route.get("/", async (req, res) => {
    try {
        const posts = await Posts.findAll({
            include : [{
                model: Users,
                as: 'users'
            }]
        });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Gagal Mendapatkan Data!!!' });
    }
});

route.get("/:id", async (req, res) => {
    try {
        const posts = await Posts.findByPk(req.params.id);
        if (Posts) {
            res.json(posts)
        } else {
            res.status(404).json({ message : 'Data Not Found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Gagal Mendapatkan Data Sesuai ID!!!' });
    }
});

route.post("/", async (req, res) => {
    try {
        const newPost = await Posts.create(req.body);
        res.status(201).json(newPost)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

route.put("/:id", async (req, res) => {
    try {
        const [updatePost] = await Posts.update(req.body, {
            where: { id: req.params.id }
        });

        if (updatePost) {
            const uPost = await Posts.findByPk(req.params.id);
            res.json(uPost);
        } else {
            res.status(404).json({ error : 'Data Not Found!!!' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

route.delete("/:id", async (req, res) => {
    try {
        const deleted = await Posts.destroy({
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
