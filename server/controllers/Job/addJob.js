import Job from '../../models/Job.js';

const addJob = async (req, res) => {
    const { jobTitle, employmentType, location, salary, description, applicationForm } = req.body;

    console.log("Creating new job:", req.body);

    try {
        // Parse application form data if provided
        let applicationFormQuestions = [];
        let applicationFormAnswers = [];
        
        if (applicationForm && applicationForm.question && applicationForm.answer) {
            applicationFormQuestions = applicationForm.question;
            applicationFormAnswers = applicationForm.answer;
        }

        // Create new job
        const job = await Job.create({
            jobTitle,
            employmentType,
            location,
            salary,
            description,
            applicationFormQuestions,
            applicationFormAnswers
        });
        
        res.status(201).json({
            success: true,
            message: 'Job created successfully',
            data: job
        });
    } catch (error) {
        console.error('Error creating job:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create job',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

export { addJob };