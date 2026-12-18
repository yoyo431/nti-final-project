const Setting = require('../models/setting-model');

const getSetting = async (req, res) => {
    try {
        let setting = await Setting.findOne();
        if (!setting) {
            setting = await Setting.create({});
        }
        res.status(200).json({ message: 'setting fetched successfully', data: setting });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
const updateSetting = async (req, res) => {
    try {
        const { siteName, heroTitle, heroText, heroButton, footerText, phone, email, address } = req.body;
        let setting = await Setting.findOne();
        if (!setting) {
            setting = await Setting.create({});
        }
        if (siteName !== undefined) {
            setting.siteName = siteName;
        }
        if (heroTitle !== undefined) {
            setting.heroTitle = heroTitle;
        }
        if (heroText !== undefined) {
            setting.heroText = heroText;
        }
        if (heroButton !== undefined) {
            setting.heroButton = heroButton;
        }
        if (footerText !== undefined) {
            setting.footerText = footerText;
        }
        if (phone !== undefined) {
            setting.phone = phone;
        }
        if (email !== undefined) {
            setting.email = email;
        }
        if (address !== undefined) {
            setting.address = address;
        }
        if (req.file) {
            setting.heroImgURL = req.file.filename;
        }
        await setting.save();
        res.status(200).json({ message: 'setting updated successfully', data: setting });
    } catch (err) {
        res.status(500).json({ message: err.message, data: null });
    }
};
module.exports = { getSetting, updateSetting };
