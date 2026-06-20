const bcrypt = require('bcryptjs');

const users = [
    {
        name: 'Admin User',
        email: 'admin@agrofert.com',
        password: bcrypt.hashSync('123456', 10),
        phone: '1234567890',
        role: 'admin',
    },
    {
        name: 'John Doe',
        email: 'john@example.com',
        password: bcrypt.hashSync('123456', 10),
        phone: '0987654321',
        role: 'user',
    },
    {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: bcrypt.hashSync('123456', 10),
        phone: '1122334455',
        role: 'user',
    },
];

module.exports = users;
