const fs = require('fs');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const axios = require('axios');
const Resume = require('../models/Resume');

exports.analyzeResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ msg: 'Please upload a resume file (PDF or DOCX)' });
        }

        const { jobDescription } = req.body;
        if (!jobDescription) {
            return res.status(400).json({ msg: 'Job description is required' });
        }

        let resumeText = '';
        const filePath = req.file.path;
        const mimeType = req.file.mimetype;

        if (mimeType === 'application/pdf') {
            const dataBuffer = fs.readFileSync(filePath);
            const data = await pdfParse(dataBuffer);
            resumeText = data.text;
        } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || req.file.originalname.endsWith('.docx')) {
            const result = await mammoth.extractRawText({ path: filePath });
            resumeText = result.value;
        } else {
            fs.unlinkSync(filePath);
            return res.status(400).json({ msg: 'Unsupported file format. Please upload PDF or DOCX.' });
        }

        fs.unlinkSync(filePath);

        // Send to AI Microservice
        const aiResponse = await axios.post(`${process.env.AI_SERVICE_URL}/analyze`, {
            resumeText,
            jobDescription
        });

        const { score, matchedSkills, missingSkills, suggestions } = aiResponse.data;

        // Save to DB
        const newResume = new Resume({
            userId: req.user.id,
            filename: req.file.originalname,
            jobDescription,
            score,
            matchedSkills,
            missingSkills,
            suggestions
        });

        await newResume.save();

        res.json(newResume);

    } catch (err) {
        console.error('Error analyzing resume:', err);
        res.status(500).send('Server Error during analysis');
    }
};

exports.getHistory = async (req, res) => {
    try {
        const resumes = await Resume.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(resumes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
