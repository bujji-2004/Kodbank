const db = require('../db');

exports.getBalance = async (req, res) => {
    try {
        const { username } = req.user;
        const token = req.cookies.token;

        // Verify token exists in UserToken table
        const [tokenRecords] = await db.query(
            'SELECT * FROM UserToken WHERE token = ? AND expiry > NOW()',
            [token]
        );

        if (tokenRecords.length === 0) {
            return res.status(401).json({ message: 'Session expired or invalid' });
        }

        // Fetch user balance by username
        const [users] = await db.query('SELECT username, balance FROM KodUser WHERE username = ?', [username]);

        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        const { balance } = users[0];

        res.status(200).json({
            message: `your balance is : ${balance}`,
            username,
            balance
        });
    } catch (error) {
        console.error('Get Balance error:', error);
        res.status(500).json({ message: 'Server error fetching balance' });
    }
};
