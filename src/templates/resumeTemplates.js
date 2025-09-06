import "../templates/resume-modern.css"
import "../templates/resume-classic.css"

export const resumeTemplates = {
    modern: ({ title, content }) =>
        ( < div className = "resume-modern" >
            <
            h1 > { title } < /h1> <
            p > { content } < /p> <
            /div>
        ),
    classic: ({ title, content }) => ( <
        div className = "resume-classic" >
        <
        h2 > { title } < /h2> <
        div > { content } < /div> <
        /div>
    ),
};