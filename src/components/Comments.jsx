import Giscus from "@giscus/react";

const Comments = () => {
    return (
        <section className="mt-16 pt-16 border-t border-slate-800">
            <Giscus
                id="comments"
                repo="Edge-Robotics-Studio/ers"
                repoId="R_kgDOWTG2uQ"
                category="Show and tell"
                categoryId="DIC_kwDOWTG2uc4DOi4W"
                mapping="pathname"
                strict="0"
                reactionsEnabled="1"
                emitMetadata="0"
                inputPosition="bottom"
                theme="https://cdn.jsdelivr.net/gh/Edge-Robotics-Studio/ers@main/src/Blog/giscus-theme.css"
                lang="en"
                loading="lazy"
            />
        </section>
    );
};

export default Comments;
