// controllers/Job/calculateJobMatch.js
import User from '../../models/User.js';
import Job from '../../models/Job.js';
import Application from '../../models/Application.js';

const calculateJobMatch = async (req, res) => {
    const { jobId, candidateId } = req.body;

    try {
        // Fetch candidate data
        const candidate = await User.findByPk(candidateId, {
            attributes: [
                'id', 'userName', 'userEmail', 'skills', 'experienceYears',
                'educationLevel', 'certifications', 'languages', 'atsScore',
                'parsedResumeData', 'linkedinUrl', 'githubUrl'
            ]
        });

        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: 'Candidate not found'
            });
        }

        // Fetch job details
        const job = await Job.findByPk(jobId, {
            include: [{
                model: User,
                as: 'postedByUser',
                attributes: ['userName', 'userEmail']
            }]
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        // Check if candidate already applied
        const existingApplication = await Application.findOne({
            where: { jobId, candidateId }
        });

        // Prepare data for n8n workflow
        const matchData = {
            candidate: {
                id: candidate.id,
                name: candidate.userName,
                email: candidate.userEmail,
                skills: candidate.skills || [],
                experienceYears: candidate.experienceYears || 0,
                educationLevel: candidate.educationLevel || 'Not specified',
                certifications: candidate.certifications || [],
                languages: candidate.languages || [],
                currentAtsScore: candidate.atsScore || 0,
                parsedResumeData: candidate.parsedResumeData || {},
                linkedinUrl: candidate.linkedinUrl,
                githubUrl: candidate.githubUrl
            },
            job: {
                id: job.id,
                title: job.jobTitle,
                company: job.company,
                location: job.location,
                employmentType: job.employmentType,
                salary: job.salary,
                description: job.description,
                requirements: job.requirements,
                benefits: job.benefits
            },
            hasApplied: !!existingApplication,
            applicationStatus: existingApplication?.applicationStatus || null
        };

        // Get n8n webhook URL from environment
        const n8nWebhookUrl = process.env.N8N_MATCH_WEBHOOK_URL || 
                              'http://localhost:5678/webhook/job-match-calculation';

        console.log('🔗 Sending data to n8n webhook:', n8nWebhookUrl);

        try {
            // Send to n8n webhook with timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

            const n8nResponse = await fetch(n8nWebhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(matchData),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            console.log('✅ n8n response status:', n8nResponse.status);

            if (!n8nResponse.ok) {
                const errorText = await n8nResponse.text();
                console.error('❌ n8n workflow error:', errorText);
                throw new Error(`n8n workflow failed with status ${n8nResponse.status}: ${errorText}`);
            }

            const matchResult = await n8nResponse.json();
            console.log('✅ Match result received:', matchResult);

            // Return match results
            return res.status(200).json({
                success: true,
                message: 'Job match calculated successfully',
                data: {
                    matchPercentage: matchResult.matchPercentage || 0,
                    acceptanceProbability: matchResult.acceptanceProbability || 0,
                    strengthAreas: matchResult.strengthAreas || [],
                    improvementAreas: matchResult.improvementAreas || [],
                    recommendations: matchResult.recommendations || [],
                    hasApplied: matchData.hasApplied,
                    skillsMatch: matchResult.skillsMatch || {},
                    experienceMatch: matchResult.experienceMatch || {},
                    detailedAnalysis: matchResult.detailedAnalysis || {}
                }
            });

        } catch (fetchError) {
            console.error('❌ Error connecting to n8n:', fetchError.message);
            
            // Check if it's a timeout or connection error
            if (fetchError.name === 'AbortError') {
                return res.status(504).json({
                    success: false,
                    message: 'n8n workflow timeout. Please ensure n8n is running.',
                    error: 'Workflow request timed out after 10 seconds'
                });
            }

            // Check if n8n is not running
            if (fetchError.message.includes('ECONNREFUSED') || fetchError.cause?.code === 'ECONNREFUSED') {
                return res.status(503).json({
                    success: false,
                    message: 'n8n service is not available. Please start n8n with: npx n8n',
                    error: 'Cannot connect to n8n webhook'
                });
            }

            // Return fallback match calculation
            console.log('⚠️ Falling back to simple match calculation');
            return res.status(200).json({
                success: true,
                message: 'Match calculated (n8n unavailable - using fallback)',
                data: calculateFallbackMatch(matchData),
                warning: 'n8n workflow unavailable, using basic calculation'
            });
        }

    } catch (error) {
        console.error('❌ Error calculating job match:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to calculate job match',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// Fallback calculation if n8n is unavailable
function calculateFallbackMatch(matchData) {
    const { candidate, job } = matchData;
    
    // Simple skills matching
    const candidateSkills = (candidate.skills || []).map(s => s.toLowerCase());
    const jobText = `${job.description} ${job.requirements}`.toLowerCase();
    
    const matchingSkills = candidateSkills.filter(skill => 
        jobText.includes(skill)
    );
    
    const skillsMatchPercentage = candidateSkills.length > 0
        ? (matchingSkills.length / candidateSkills.length) * 100
        : 0;
    
    // Simple overall match
    const overallMatch = Math.min(skillsMatchPercentage, 100);
    const acceptanceProbability = Math.min(overallMatch * 0.8, 100);
    
    return {
        matchPercentage: Math.round(overallMatch * 10) / 10,
        acceptanceProbability: Math.round(acceptanceProbability * 10) / 10,
        strengthAreas: matchingSkills.length > 0 ? ['Technical Skills'] : [],
        improvementAreas: matchingSkills.length === 0 ? ['Acquire relevant technical skills'] : [],
        recommendations: [
            overallMatch >= 50 
                ? 'Good potential match. Consider applying!' 
                : 'Build more relevant skills before applying.'
        ],
        skillsMatch: {
            matchingSkills: matchingSkills,
            matchPercentage: Math.round(skillsMatchPercentage * 10) / 10,
            totalRequired: candidateSkills.length
        },
        experienceMatch: {
            candidateYears: candidate.experienceYears || 0,
            requiredYears: 0,
            matchPercentage: 50
        },
        detailedAnalysis: {
            candidateName: candidate.name,
            jobTitle: job.title,
            company: job.company,
            analyzedAt: new Date().toISOString(),
            note: 'Fallback calculation - n8n workflow unavailable'
        }
    };
}

export { calculateJobMatch };