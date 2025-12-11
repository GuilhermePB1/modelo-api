const User = require('../models/user.js');
const { nullToEmpty } = require('../utils/nullToEmpty.js');

class UserController {
    // Criar novo usuário
    async create(req, res) {
        try {

            const { username, password } = req.body;

            if (!username || !password) {
                return res.status(400).json({ 
                    error: 'Username e password são obrigatórios' 
                });
            }

            const user = await User.create({
                username,
                password
            });

            return res.status(201).json({
                message: 'Usuário criado com sucesso',
                user: {
                    id: user.id,
                    username: user.username,
                    sessionCode: user.sessionCode
                }
            });
        } catch (error) {
            if (error.name === 'SequelizeUniqueConstraintError') {
                return res.status(409).json({ 
                    error: 'Username já existe' 
                });
            }
            return res.status(500).json({ 
                error: 'Erro ao criar usuário',
                details: error.message 
            });
        }
    }

    // Listar todos os usuários
    async getAll(req, res) {
        try {
            const users = await User.findAll({
                attributes: ['id', 'username', 'sessionCode']
            });

            return res.json({
                count: users.length,
                users: users.map(user => nullToEmpty(user.toJSON()))
            });
        } catch (error) {
            return res.status(500).json({ 
                error: 'Erro ao buscar usuários',
                details: error.message 
            });
        }
    }

    // Buscar usuário por ID
    async getById(req, res) {
        try {
            const { id } = req.params;
            const user = await User.findByPk(id, {
                attributes: ['id', 'username', 'sessionCode']
            });

            if (!user) {
                return res.status(404).json({ 
                    error: 'Usuário não encontrado' 
                });
            }

            return res.json({
                user: nullToEmpty(user.toJSON())
            });
        } catch (error) {
            return res.status(500).json({ 
                error: 'Erro ao buscar usuário',
                details: error.message 
            });
        }
    }

    // Atualizar usuário
    async update(req, res) {
        try {
            const { id } = req.params;
            const { username, password } = req.body;

            const user = await User.findByPk(id);

            if (!user) {
                return res.status(404).json({ 
                    error: 'Usuário não encontrado' 
                });
            }

            const updateData = {};
            if (username) updateData.username = username;
            if (password) updateData.password = password;

            await user.update(updateData);

            return res.json({
                message: 'Usuário atualizado com sucesso',
                user: {
                    id: user.id,
                    username: user.username,
                    sessionCode: user.sessionCode
                }
            });
        } catch (error) {
            if (error.name === 'SequelizeUniqueConstraintError') {
                return res.status(409).json({ 
                    error: 'Username já existe' 
                });
            }
            return res.status(500).json({ 
                error: 'Erro ao atualizar usuário',
                details: error.message 
            });
        }
    }

    // Deletar usuário
    async delete(req, res) {
        try {
            const { id } = req.params;
            const user = await User.findByPk(id);

            if (!user) {
                return res.status(404).json({ 
                    error: 'Usuário não encontrado' 
                });
            }

            await user.destroy();

            return res.json({
                message: 'Usuário deletado com sucesso'
            });
        } catch (error) {
            return res.status(500).json({ 
                error: 'Erro ao deletar usuário',
                details: error.message 
            });
        }
    }
}

module.exports = new UserController();
