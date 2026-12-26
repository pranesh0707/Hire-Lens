
import { Link } from "react-router";
import ScoreCircle from "~/components/ScoreCircle";

const ResumeCard = ({ resume }: { resume: Resume }) => {
    return (
        <Link
            to={`/resume/${resume.id}`}
            className="resume-card animate-in fade-in duration-1000"
        >
            <div className="flex flex-col gap-2">
                <h2 className="text-black font-bold wrap-break-word">
                    {resume.companyName}
                </h2>

                <h2 className="text-gray-500 wrap-break-word">
                    {resume.jobTitle}
                </h2>
            </div>

            <div className="shrink-0">
                <ScoreCircle score={resume.feedback.overallScore} />
            </div>

            <div className="gradient-border animate-in duration-1000 fade-in">
                <div className="w-full h-full">
                    <img
                        src={resume.imagePath}
                        alt="Resume preview"
                        className="w-full h-48 object-cover object-top"
                    />
                </div>
            </div>
        </Link>
    );
};

export default ResumeCard;
